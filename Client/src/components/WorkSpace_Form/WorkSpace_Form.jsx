import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Upload, X } from "lucide-react";

import { Button } from "../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../components/ui/dialog";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../components/ui/form";

import { Input } from "../../components/ui/input";
import { useCreateWorkspaceMutation } from "@/features/services/workspace";
import { toast } from "react-toastify";

/* ---------------- ZOD SCHEMA ---------------- */
const formSchema = z.object({
  image_url: z.any().optional(),
  name: z.string().min(2, "Organization name must be at least 2 characters."),
  slug: z.string().min(2, "Slug must be at least 2 characters."),
});

export function CreateOrganizationModal() {
  const [createWorkspace, { isLoading }] = useCreateWorkspaceMutation();
  const [preview, setPreview] = useState(null);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      image_url: null,
      name: "",
      slug: "",
    },
  });

  const onSubmit = async (values) => {
    try {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("slug", values.slug);

      if (values.image_url) {
        formData.append("image_url", values.image_url);
      }

      await createWorkspace(formData).unwrap();
      toast.success(`${values.name} created successfully!`, {
        autoClose: 2000,
        theme: "colored",
        position: "bottom-right",
      });

      form.reset();
      setPreview(null);
    } catch (error) {
      console.error("Create Workspace Error:", error);
      alert("Error creating workspace");
    }
  };

  const handleFileChange = (e, onChange) => {
    const file = e.target.files[0];
    if (file) {
      onChange(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="hover:bg-gray-100 flex items-center gap-1 cursor-pointer p-2 rounded-md transition-colors">
          <Plus size={16} className="text-[#418CFF]" />
          <p className="text-sm font-medium text-[#418CFF]">Create Workspace</p>
        </div>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md p-6 rounded-xl">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Create organization
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="image_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Logo</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-4">
                      <div className="relative w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden">
                        {preview ? (
                          <>
                            <img
                              src={preview}
                              alt="Preview"
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                setPreview(null);
                                field.onChange(null);
                              }}
                              className="absolute top-1 right-1 bg-white rounded-full p-0.5"
                            >
                              <X size={14} />
                            </button>
                          </>
                        ) : (
                          <Upload className="text-gray-400" />
                        )}
                      </div>

                      <div>
                        <Input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          id="logo-upload"
                          onChange={(e) => handleFileChange(e, field.onChange)}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() =>
                            document.getElementById("logo-upload").click()
                          }
                        >
                          Upload
                        </Button>
                        <FormDescription className="text-xs text-gray-400 mt-1">
                          1:1 ratio, max 10MB
                        </FormDescription>
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Organization name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="slug"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Slug</FormLabel>
                  <FormControl>
                    <Input placeholder="my-org" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#418CFF] hover:bg-[#3578e5]"
            >
              {isLoading ? "Creating..." : "Create organization"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

export default CreateOrganizationModal;
