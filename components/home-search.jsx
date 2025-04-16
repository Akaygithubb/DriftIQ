"use client";
import React, { useEffect, useState } from "react";
import { Input } from "./ui/input";
import { Camera, Upload } from "lucide-react";
import { Button } from "./ui/button";
import { useDropzone } from "react-dropzone";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import useFetch from "@/hooks/use-fetch";
import { processImageSearch } from "@/actions/home";

const HomeSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isImageSearchActive, setIsImageSearchActive] = useState(false);
  const [searchImage, setSearchImage] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  const {
    loading: isProcessing,
    fn: processImageFn,
    data: processResult,
    error: processError,
  } = useFetch(processImageSearch);

  const router=useRouter();

  const handleTextSubmit = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      toast.error("Please enter a search term");
      return;
    }
    router.push(`/cars?search=${encodeURIComponent(searchTerm)}`);
  };
  const handleImageSearch = async (e) => {
    e.preventDefault();
    if (!searchImage) {
      toast.error("Please upload an image first");
      return;
    }

    await processImageFn(searchImage);
  };

  useEffect(() => {
    if (processError) {
      toast.error(
        "Failed to analyze image: " + (processError.message || "Unknown error")
      );
    }
  }, [processError]);


  useEffect(() => {
    if (processResult?.success) {
      const params = new URLSearchParams();
        // Add extracted params to the search
        if (processResult.data.make) params.set("make", processResult.data.make);
        if (processResult.data.bodyType)
          params.set("bodyType", processResult.data.bodyType);
        if (processResult.data.color)
          params.set("color", processResult.data.color);

        router.push(`/cars?${params.toString()}`);
    }

    
  },[processResult]);



  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size must be less than 5MB");
        return;
      }

      setIsUploading(true);
      setSearchImage(file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setIsUploading(false);
        toast.success("Image uploaded successfully");
      };
      reader.onerror = () => {
        setIsUploading(false);
        toast.error("Failed to read the image");
      };
      reader.readAsDataURL(file);
    }
  };
  const { getRootProps, getInputProps, isDragActive, isDragReject } =
    useDropzone({
      onDrop,
      accept: {
        "image/*": [".jpeg", ".jpg", ".png"],
      },
      maxFiles: 1,
    });

  return (
    <div>
      <form onSubmit={handleTextSubmit}>
        <div className="relative flex items-center">
          <Input
            type="text"
            placeholder="Enter make, model, or use our AI Image Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-12 py-6 w-full rounded-full border-gray-300 bg-white/95 backdrop-blur-sm"
          />

          <div className="absolute right-[100px]">
            <Camera
              size={35}
              onClick={() => setIsImageSearchActive(!isImageSearchActive)}
              className="cursor-pointer rounded-xl p-1.5"
              style={{
                background: isImageSearchActive ? "black" : "",
                color: isImageSearchActive ? "white" : "",
              }}
            />
          </div>

          <Button type="submit" className="absolute right-2 rounded-full">
            Search
          </Button>
        </div>
      </form>

      {isImageSearchActive && (
        <div className="mt-4">
          <form onSubmit={handleImageSearch}>
            <div className="border-2 border-dashed border-gray-300 rounded-3xl p-6 text-center">
              {imagePreview ? (
                <div className="flex flex-col items-center">
                  <img
                    src={imagePreview}
                    alt="Car preview"
                    className="h-40 object-contain mb-4"
                  />

                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchImage(null);
                      setImagePreview("");
                      toast.info("Image removed");
                    }}
                  >
                    Remove Image
                  </Button>
                </div>
              ) : (
                <div {...getRootProps()} className="cursor-pointer">
                  <input {...getInputProps()} />
                  <div className="flex flex-col items-center">
                    <Upload className="h-12 w-12 text-gray-400 mb-2" />
                    <p className="text-gray-500 mb-2">
                      {isDragActive && !isDragReject
                        ? "Leave the file here to upload"
                        : "Drag & drop a car image or click to select"}
                    </p>
                    {isDragReject && (
                      <p className="text-red-500 mb-2">Invalid image type</p>
                    )}
                    <p className="text-gray-400 text-sm">
                      Supports: JPG, PNG (max 5MB)
                    </p>
                  </div>
                </div>
              )}
            </div>

            {imagePreview && (
              <Button
              type="submit"
                className="w-full mt-2"
                disabled={isUploading||isProcessing}>
                {isUploading ? "Uploading..." :  isProcessing
                  ? "Analyzing image...": "Search with this Image"}
              </Button>
            )}
          </form>
        </div>
      )}
    </div>
  );
};

export default HomeSearch;


//todo-->

// The HomeSearch component in React is designed to provide users with two ways to search for cars: through a text-based query or by uploading an image for AI-powered image search. Initially, users can enter a search term, such as a car make, model, or any related keyword. When a user submits the form with a text query, the app navigates to a new page displaying the search results based on the entered term.

// The component features a toggle to switch to image search mode, which is triggered by a camera icon. When activated, users can upload an image of a car to initiate an image-based search. The image is handled using the react-dropzone library, which allows users to drag and drop an image or select one manually from their device. It supports image file types like JPG, JPEG, and PNG with a size limit of 5MB. Once the user uploads an image, a preview of the image is displayed, and the component offers the option to remove it if needed.

// If an image is uploaded, it triggers a call to a function (processImageSearch) to analyze the image and extract details such as the car's make, body type, and color. The useFetch custom hook is used to handle the API request for image processing, and the response is checked to ensure the process was successful. If successful, the extracted parameters (make, body type, color) are added as query parameters in the URL, and the user is redirected to a results page with the filtered search.

// Throughout the process, the component manages various states, such as uploading and processing statuses, by showing loading indicators and disabling buttons when necessary. If the image exceeds the size limit or an invalid image type is uploaded, appropriate error messages are shown. The component uses the sonner library for user notifications like success, error, and info to keep users informed about the status of their actions.

// In summary, HomeSearch provides a flexible and user-friendly search interface that allows users to either type in their query or upload an image to search for cars. It handles image uploads, provides feedback to the user, and processes the image to extract relevant details for filtering the search results.