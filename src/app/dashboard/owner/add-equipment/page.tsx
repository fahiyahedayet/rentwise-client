"use client";

import { useState } from "react";
import {
    PackagePlus,
    MapPin,
    Tag,
    ImagePlus,
    FileText,
    UserRound,
    Mail,
    Send,
} from "lucide-react";

export default function AddEquipmentPage() {
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        description: "",
        location: "",
        price: "",
        rentalType: "",
        quantity: "",
        condition: "",
        brand: "",
        model: "",
        image: "",
        terms: "",
        ownerName: "",
        ownerEmail: "",
    });

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <div className="mx-auto max-w-5xl space-y-8">
            <div>
                <p className="mb-2 text-sm text-[#8A8178]">
                    Owner Dashboard / Add Equipment
                </p>
                <h1 className="text-2xl font-bold text-[#1E2022] sm:text-3xl">
                    Add New Equipment
                </h1>
                <p className="mt-2 text-sm text-[#77716B]">
                    List your equipment and make it available for rental.
                </p>
            </div>

            {/* Basic Information */}
            <div className="rounded-2xl border border-[#E9E5DE] bg-white p-6 sm:p-8">
                <div className="mb-7 flex items-center gap-3 border-b border-[#E9E5DE] pb-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F3EF]">
                        <PackagePlus size={22} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-[#1E2022]">
                            Basic Information
                        </h2>
                        <p className="text-sm text-[#8A8178]">
                            Provide the basic details of your equipment.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#514A43]">
                            Equipment Name *
                        </label>
                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. Professional Excavator"
                            className="w-full rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] px-4 py-3.5 text-sm outline-none transition focus:border-[#1E2022]"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#514A43]">
                            Equipment Category *
                        </label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] px-4 py-3.5 text-sm text-[#77716B] outline-none transition focus:border-[#1E2022]"
                        >
                            <option value="">Select a category</option>
                            <option value="Construction">Construction</option>
                            <option value="Agriculture">Agriculture</option>
                            <option value="Power Equipment">Power Equipment</option>
                            <option value="Transportation">Transportation</option>
                            <option value="Tools">Tools & Machinery</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-[#514A43]">
                            Description *
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={5}
                            maxLength={1000}
                            placeholder="Describe your equipment, its features and usage..."
                            className="w-full resize-none rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] px-4 py-3.5 text-sm outline-none transition focus:border-[#1E2022]"
                        />
                        <p className="mt-1 text-right text-xs text-[#A49C93]">
                            {formData.description.length}/1000 characters
                        </p>
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-[#514A43]">
                            Equipment Location *
                        </label>
                        <div className="relative">
                            <MapPin
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999187]"
                            />
                            <input
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="e.g. Agrabad, Chattogram"
                                className="w-full rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[#1E2022]"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Rental & Pricing */}
            <div className="rounded-2xl border border-[#E9E5DE] bg-white p-6 sm:p-8">
                <div className="mb-7 flex items-center gap-3 border-b border-[#E9E5DE] pb-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F3EF]">
                        <Tag size={22} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-[#1E2022]">
                            Rental & Pricing
                        </h2>
                        <p className="text-sm text-[#8A8178]">
                            Set your rental price and equipment availability.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#514A43]">
                            Rental Price (৳) *
                        </label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="e.g. 2500"
                            min="1"
                            className="w-full rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] px-4 py-3.5 text-sm outline-none transition focus:border-[#1E2022]"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#514A43]">
                            Rental Type *
                        </label>
                        <select
                            name="rentalType"
                            value={formData.rentalType}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] px-4 py-3.5 text-sm outline-none transition focus:border-[#1E2022]"
                        >
                            <option value="">Select rental type</option>
                            <option value="Daily">Daily</option>
                            <option value="Weekly">Weekly</option>
                            <option value="Monthly">Monthly</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#514A43]">
                            Available Quantity *
                        </label>
                        <input
                            type="number"
                            name="quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            placeholder="e.g. 5"
                            min="1"
                            className="w-full rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] px-4 py-3.5 text-sm outline-none transition focus:border-[#1E2022]"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#514A43]">
                            Equipment Condition *
                        </label>
                        <select
                            name="condition"
                            value={formData.condition}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] px-4 py-3.5 text-sm outline-none transition focus:border-[#1E2022]"
                        >
                            <option value="">Select condition</option>
                            <option value="Brand New">Brand New</option>
                            <option value="Like New">Like New</option>
                            <option value="Good">Good</option>
                            <option value="Fair">Fair</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Equipment Details & Image */}
            <div className="rounded-2xl border border-[#E9E5DE] bg-white p-6 sm:p-8">
                <div className="mb-7 flex items-center gap-3 border-b border-[#E9E5DE] pb-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F3EF]">
                        <ImagePlus size={22} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-[#1E2022]">
                            Equipment Details & Image
                        </h2>
                        <p className="text-sm text-[#8A8178]">
                            Add brand information and an image of your equipment.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#514A43]">
                            Brand *
                        </label>
                        <input
                            name="brand"
                            value={formData.brand}
                            onChange={handleChange}
                            placeholder="e.g. Caterpillar"
                            className="w-full rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] px-4 py-3.5 text-sm outline-none focus:border-[#1E2022]"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#514A43]">
                            Model *
                        </label>
                        <input
                            name="model"
                            value={formData.model}
                            onChange={handleChange}
                            placeholder="e.g. CAT 320D"
                            className="w-full rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] px-4 py-3.5 text-sm outline-none focus:border-[#1E2022]"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-[#514A43]">
                            Equipment Image URL *
                        </label>
                        <input
                            name="image"
                            type="url"
                            value={formData.image}
                            onChange={handleChange}
                            placeholder="https://example.com/equipment-image.jpg"
                            className="w-full rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] px-4 py-3.5 text-sm outline-none focus:border-[#1E2022]"
                        />
                        <p className="mt-2 text-xs text-[#999187]">
                            Paste a direct image link. We&apos;ll add image upload functionality later.
                        </p>
                    </div>

                    {formData.image && (
                        <div className="md:col-span-2">
                            <p className="mb-3 text-sm font-medium text-[#514A43]">
                                Image Preview
                            </p>
                            <img
                                src={formData.image}
                                alt="Equipment preview"
                                className="h-56 w-full rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] object-cover sm:w-96"
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Rental Terms & Owner Information */}
            <div className="rounded-2xl border border-[#E9E5DE] bg-white p-6 sm:p-8">
                <div className="mb-7 flex items-center gap-3 border-b border-[#E9E5DE] pb-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F3EF]">
                        <FileText size={22} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-[#1E2022]">
                            Rental Terms & Owner Information
                        </h2>
                        <p className="text-sm text-[#8A8178]">
                            Set your rental rules and provide owner details.
                        </p>
                    </div>
                </div>

                <div className="space-y-6">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#514A43]">
                            Rental Terms & Conditions *
                        </label>
                        <textarea
                            name="terms"
                            value={formData.terms}
                            onChange={handleChange}
                            rows={5}
                            placeholder="Mention your rental rules, security deposit, usage restrictions, return policy, etc."
                            className="w-full resize-none rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] px-4 py-3.5 text-sm outline-none transition focus:border-[#1E2022]"
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#514A43]">
                                Owner Name *
                            </label>
                            <div className="relative">
                                <UserRound
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999187]"
                                />
                                <input
                                    name="ownerName"
                                    value={formData.ownerName}
                                    onChange={handleChange}
                                    placeholder="Enter owner name"
                                    className="w-full rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[#1E2022]"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#514A43]">
                                Owner Email *
                            </label>
                            <div className="relative">
                                <Mail
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999187]"
                                />
                                <input
                                    type="email"
                                    name="ownerEmail"
                                    value={formData.ownerEmail}
                                    onChange={handleChange}
                                    placeholder="owner@example.com"
                                    className="w-full rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[#1E2022]"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-[#E9E5DE] bg-[#F8F7F4] p-4">
                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                            <div>
                                <p className="text-sm font-semibold text-[#1E2022]">
                                    Listing Status
                                </p>
                                <p className="mt-1 text-xs text-[#8A8178]">
                                    Your equipment will be reviewed by an administrator.
                                </p>
                            </div>
                            <span className="w-fit rounded-full bg-amber-100 px-4 py-2 text-xs font-semibold text-amber-700">
                                Pending Approval
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#E9E5DE] pt-6 sm:flex-row">
                        <button
                            type="button"
                            onClick={() =>
                                setFormData({
                                    name: "",
                                    category: "",
                                    description: "",
                                    location: "",
                                    price: "",
                                    rentalType: "",
                                    quantity: "",
                                    condition: "",
                                    brand: "",
                                    model: "",
                                    image: "",
                                    terms: "",
                                    ownerName: "",
                                    ownerEmail: "",
                                })
                            }
                            className="rounded-xl border border-[#E9E5DE] px-6 py-3 text-sm font-semibold text-[#514A43] transition hover:bg-[#F8F7F4]"
                        >
                            Reset Form
                        </button>

                        <button
                            type="button"
                            onClick={() => alert("UI completed! Backend integration is coming next.")}
                            className="flex items-center justify-center gap-2 rounded-xl bg-[#1E2022] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#34414A]"
                        >
                            <Send size={17} />
                            Submit Equipment
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}