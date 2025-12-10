import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import PhotoUpload from '@/components/PhotoUpload';
import Header from '@/components/Header';
import LoadingSpinner from '@/components/LoadingSpinner';
import { toast } from '@/hooks/use-toast';
import { getProfile, saveProfile, generateId, StudentProfile } from '@/utils/storage';

const Profile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    photo: '',
    age: '',
    address: '',
    collegeName: '',
    course: '',
    year: '',
    phoneNumber: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const existingProfile = getProfile();
    if (existingProfile) {
      setIsEdit(true);
      setFormData({
        name: existingProfile.name,
        photo: existingProfile.photo,
        age: existingProfile.age.toString(),
        address: existingProfile.address,
        collegeName: existingProfile.collegeName,
        course: existingProfile.course,
        year: existingProfile.year,
        phoneNumber: existingProfile.phoneNumber,
      });
    }
  }, []);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.age || parseInt(formData.age) < 16 || parseInt(formData.age) > 30) {
      newErrors.age = 'Age must be between 16 and 30';
    }
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.collegeName.trim()) newErrors.collegeName = 'College name is required';
    if (!formData.course.trim()) newErrors.course = 'Course is required';
    if (!formData.year) newErrors.year = 'Year is required';
    if (!formData.phoneNumber.match(/^\d{10}$/)) {
      newErrors.phoneNumber = 'Enter a valid 10-digit phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) {
      toast({
        title: "Validation Error",
        description: "Please fill all required fields correctly.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    // Simulate save delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const existingProfile = getProfile();
    const profile: StudentProfile = {
      id: existingProfile?.id || generateId(),
      name: formData.name.trim(),
      photo: formData.photo,
      age: parseInt(formData.age),
      address: formData.address.trim(),
      collegeName: formData.collegeName.trim(),
      course: formData.course.trim(),
      year: formData.year,
      phoneNumber: formData.phoneNumber,
      createdAt: existingProfile?.createdAt || new Date().toISOString(),
    };

    saveProfile(profile);
    setLoading(false);

    toast({
      title: isEdit ? "Profile Updated" : "Profile Created",
      description: isEdit ? "Your profile has been updated successfully." : "Welcome! Your profile has been created.",
    });

    navigate('/dashboard');
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (loading) {
    return <LoadingSpinner message={isEdit ? "Updating profile..." : "Creating profile..."} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8">
        <div className="max-w-2xl mx-auto">
          {isEdit && (
            <Button
              variant="ghost"
              onClick={() => navigate('/dashboard')}
              className="mb-4 gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          )}

          <div className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-lg animate-fade-in">
            <div className="text-center mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {isEdit ? 'Edit Profile' : 'Create Your Profile'}
              </h1>
              <p className="text-muted-foreground">
                {isEdit ? 'Update your student information' : 'Fill in your details to get started'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Photo Upload */}
              <div className="flex justify-center">
                <PhotoUpload
                  value={formData.photo}
                  onChange={(value) => handleChange('photo', value)}
                />
              </div>

              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Enter your full name"
                  className={errors.name ? 'border-destructive' : ''}
                />
                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
              </div>

              {/* Age & Phone */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age *</Label>
                  <Input
                    id="age"
                    type="number"
                    min="16"
                    max="30"
                    value={formData.age}
                    onChange={(e) => handleChange('age', e.target.value)}
                    placeholder="Age"
                    className={errors.age ? 'border-destructive' : ''}
                  />
                  {errors.age && <p className="text-sm text-destructive">{errors.age}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => handleChange('phoneNumber', e.target.value)}
                    placeholder="10-digit number"
                    maxLength={10}
                    className={errors.phoneNumber ? 'border-destructive' : ''}
                  />
                  {errors.phoneNumber && <p className="text-sm text-destructive">{errors.phoneNumber}</p>}
                </div>
              </div>

              {/* Address */}
              <div className="space-y-2">
                <Label htmlFor="address">Address *</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  placeholder="Enter your residential address"
                  rows={2}
                  className={errors.address ? 'border-destructive' : ''}
                />
                {errors.address && <p className="text-sm text-destructive">{errors.address}</p>}
              </div>

              {/* College Name */}
              <div className="space-y-2">
                <Label htmlFor="college">College Name *</Label>
                <Input
                  id="college"
                  value={formData.collegeName}
                  onChange={(e) => handleChange('collegeName', e.target.value)}
                  placeholder="Enter your college name"
                  className={errors.collegeName ? 'border-destructive' : ''}
                />
                {errors.collegeName && <p className="text-sm text-destructive">{errors.collegeName}</p>}
              </div>

              {/* Course & Year */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="course">Course *</Label>
                  <Input
                    id="course"
                    value={formData.course}
                    onChange={(e) => handleChange('course', e.target.value)}
                    placeholder="e.g., B.Tech, BBA"
                    className={errors.course ? 'border-destructive' : ''}
                  />
                  {errors.course && <p className="text-sm text-destructive">{errors.course}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="year">Year *</Label>
                  <Select
                    value={formData.year}
                    onValueChange={(value) => handleChange('year', value)}
                  >
                    <SelectTrigger className={errors.year ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1st Year</SelectItem>
                      <SelectItem value="2">2nd Year</SelectItem>
                      <SelectItem value="3">3rd Year</SelectItem>
                      <SelectItem value="4">4th Year</SelectItem>
                      <SelectItem value="5">5th Year</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.year && <p className="text-sm text-destructive">{errors.year}</p>}
                </div>
              </div>

              <Button
                type="submit"
                variant="gradient"
                size="lg"
                className="w-full gap-2"
              >
                <Save className="h-5 w-5" />
                {isEdit ? 'Update Profile' : 'Create Profile'}
              </Button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
