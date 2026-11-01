"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { apiClient } from "@/lib/api-client"

const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens"),
  description: z.string().optional(),
  category_id: z.string().min(1, "Category is required"),
  is_active: z.boolean(),
  is_featured: z.boolean(),
  is_new: z.boolean(),
  is_bestseller: z.boolean(),
  is_limited: z.boolean(),
  seo_title: z.string().optional(),
  seo_description: z.string().optional(),
})

type ProductFormData = z.infer<typeof productSchema>

interface ProductFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
  product?: any
  categories?: any[]
}

export function ProductForm({ open, onOpenChange, onSuccess, product, categories = [] }: ProductFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const form = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: product ? {
      name: product.name,
      slug: product.slug,
      description: product.description || "",
      category_id: product.category_id,
      is_active: product.is_active,
      is_featured: product.is_featured,
      is_new: product.is_new,
      is_bestseller: product.is_bestseller,
      is_limited: product.is_limited,
      seo_title: product.seo_title || "",
      seo_description: product.seo_description || "",
    } : {
      name: "",
      slug: "",
      description: "",
      category_id: "",
      is_active: true,
      is_featured: false,
      is_new: false,
      is_bestseller: false,
      is_limited: false,
      seo_title: "",
      seo_description: "",
    },
  })

  const onSubmit = async (data: ProductFormData) => {
    setLoading(true)
    setError(null)

    try {
      if (product) {
        await apiClient.updateProduct(product.id, data)
      } else {
        await apiClient.createProduct(data)
      }
      onSuccess()
      onOpenChange(false)
      form.reset()
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to save product")
    } finally {
      setLoading(false)
    }
  }

  const generateSlug = (name: string) => {
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
    form.setValue("slug", slug)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product ? "Edit Product" : "Create Product"}</DialogTitle>
          <DialogDescription>
            {product ? "Update the product details below." : "Create a new product for your catalog."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name *</Label>
            <Input
              id="name"
              {...form.register("name")}
              onChange={(e) => {
                form.register("name").onChange(e)
                if (!product) generateSlug(e.target.value)
              }}
              placeholder="e.g., Oversized T-Shirt"
            />
            {form.formState.errors.name && (
              <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="slug">Slug *</Label>
            <Input
              id="slug"
              {...form.register("slug")}
              placeholder="e.g., oversized-t-shirt"
            />
            {form.formState.errors.slug && (
              <p className="text-sm text-destructive">{form.formState.errors.slug.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="category_id">Category *</Label>
            <Select
              value={form.watch("category_id")}
              onValueChange={(value) => form.setValue("category_id", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {form.formState.errors.category_id && (
              <p className="text-sm text-destructive">{form.formState.errors.category_id.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              {...form.register("description")}
              placeholder="Product description"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Switch
                id="is_active"
                checked={form.watch("is_active")}
                onCheckedChange={(checked) => form.setValue("is_active", checked)}
              />
              <Label htmlFor="is_active">Active</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="is_featured"
                checked={form.watch("is_featured")}
                onCheckedChange={(checked) => form.setValue("is_featured", checked)}
              />
              <Label htmlFor="is_featured">Featured</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="is_new"
                checked={form.watch("is_new")}
                onCheckedChange={(checked) => form.setValue("is_new", checked)}
              />
              <Label htmlFor="is_new">New</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="is_bestseller"
                checked={form.watch("is_bestseller")}
                onCheckedChange={(checked) => form.setValue("is_bestseller", checked)}
              />
              <Label htmlFor="is_bestseller">Bestseller</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="is_limited"
                checked={form.watch("is_limited")}
                onCheckedChange={(checked) => form.setValue("is_limited", checked)}
              />
              <Label htmlFor="is_limited">Limited Edition</Label>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="seo_title">SEO Title</Label>
            <Input
              id="seo_title"
              {...form.register("seo_title")}
              placeholder="SEO title for search engines"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="seo_description">SEO Description</Label>
            <Textarea
              id="seo_description"
              {...form.register("seo_description")}
              placeholder="SEO description for search engines"
              rows={2}
            />
          </div>

          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : product ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
