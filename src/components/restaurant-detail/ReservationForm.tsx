import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/CustomSelect";
import { Calendar, Clock, Users, CalendarCheck } from "lucide-react";
import { Restaurant, ReservationSlot } from "../../types";

interface ReservationFormProps {
  restaurant: Restaurant;
  availableSlots: ReservationSlot[];
  initialDate?: string;
  initialTime?: string;
  initialPartySize?: string;
}

const ReservationForm: React.FC<ReservationFormProps> = ({
  restaurant,
  availableSlots,
  initialDate = "",
  initialTime = "",
  initialPartySize = "2",
}) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    date: initialDate,
    time: initialTime,
    partySize: initialPartySize,
    name: "",
    email: "",
    phone: "",
    specialRequests: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error when field is modified
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.date) newErrors.date = "Please select a date";
    if (!formData.time) newErrors.time = "Please select a time";
    if (!formData.name) newErrors.name = "Please enter your name";
    if (!formData.email) newErrors.email = "Please enter your email";
    if (!formData.phone) newErrors.phone = "Please enter your phone number";

    // Email validation
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Phone validation (simple check)
    if (formData.phone && !/^\+?[0-9\s\-\(\)]{8,}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      // Redirect to confirmation page
      navigate(`/reservation-confirmation?restaurantId=${restaurant.id}`);
    }, 1500);
  };

  const timeOptions = availableSlots
    .filter((slot) => !formData.date || slot.date === formData.date)
    .map((slot) => ({
      value: slot.time,
      label: slot.time,
    }));

  // Add empty option
  if (timeOptions.length > 0) {
    timeOptions.unshift({ value: "", label: "Select time" });
  }

  // Generate party size options (1-20)
  const partySizeOptions = Array.from({ length: 20 }, (_, i) => {
    const num = i + 1;
    return {
      value: num.toString(),
      label: num === 1 ? "1 person" : `${num} people`,
    };
  });

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-md p-6">
      <h3 className="text-xl font-serif font-semibold text-secondary-900 dark:text-white mb-4">
        Make a Reservation
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            type="date"
            name="date"
            label="Date"
            min={today}
            value={formData.date}
            onChange={handleChange}
            leftIcon={<Calendar size={18} />}
            error={errors.date}
            fullWidth
          />

          <Select
            name="time"
            label="Time"
            value={formData.time}
            onChange={handleChange}
            options={
              timeOptions.length > 0
                ? timeOptions
                : [{ value: "", label: "Select date first" }]
            }
            leftIcon={<Clock size={18} />}
            error={errors.time}
            disabled={!formData.date || timeOptions.length === 0}
            fullWidth
          />

          <Select
            name="partySize"
            label="Party Size"
            value={formData.partySize}
            onChange={handleChange}
            options={partySizeOptions}
            leftIcon={<Users size={18} />}
            fullWidth
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            type="text"
            name="name"
            label="Full Name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            fullWidth
          />

          <Input
            type="email"
            name="email"
            label="Email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            fullWidth
          />
        </div>

        <Input
          type="tel"
          name="phone"
          label="Phone Number"
          placeholder="Enter your phone number"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
          fullWidth
        />

        <div>
          <label
            htmlFor="specialRequests"
            className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1"
          >
            Special Requests (optional)
          </label>
          <textarea
            id="specialRequests"
            name="specialRequests"
            rows={3}
            placeholder="Any special requests or dietary requirements?"
            value={formData.specialRequests}
            onChange={handleChange}
            className="w-full rounded-lg border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-800 p-2.5 text-secondary-900 dark:text-white placeholder-secondary-400 dark:placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isSubmitting}
          leftIcon={<CalendarCheck size={18} />}
          fullWidth
          disabled={!formData.date || !formData.time}
        >
          Complete Reservation
        </Button>

        <p className="text-xs text-secondary-500 dark:text-secondary-400 text-center">
          By clicking "Complete Reservation", you agree to our terms of service
          and privacy policy.
        </p>
      </form>
    </div>
  );
};

export default ReservationForm;
