import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBlogSchema, updateBlogSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // POST /api/blogs - Create a new blog post
  app.post("/api/blogs", async (req: Request, res: Response) => {
    try {
      const parsed = insertBlogSchema.parse(req.body);
      const blog = await storage.createBlog(parsed);
      res.status(201).json(blog);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid blog data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create blog" });
      }
    }
  });

  // PUT /api/blogs/:id - Update a blog post
  app.put("/api/blogs/:id", async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const parsed = updateBlogSchema.parse(req.body);
      const blog = await storage.updateBlog(id, parsed);
      
      if (!blog) {
        res.status(404).json({ error: "Blog not found" });
        return;
      }
      
      res.json(blog);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid blog data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to update blog" });
      }
    }
  });

  // GET /api/blogs - Get all blog posts (public previews)
  app.get("/api/blogs", async (req: Request, res: Response) => {
    try {
      const publishedOnly = req.query.published === "true";
      const blogs = await storage.getAllBlogs(publishedOnly);
      res.json(blogs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch blogs" });
    }
  });

  // GET /api/blogs/sitemap.xml - Generate sitemap
  app.get("/api/blogs/sitemap.xml", async (req: Request, res: Response) => {
    try {
      const blogs = await storage.getAllBlogs(true);
      const baseUrl = `${req.protocol}://${req.get("host")}`;
      
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/blog</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
${blogs.map((blog) => `  <url>
    <loc>${baseUrl}/blog/${blog.slug}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join("\n")}
</urlset>`;
      
      res.type("application/xml").send(sitemap);
    } catch (error) {
      res.status(500).json({ error: "Failed to generate sitemap" });
    }
  });

  // GET /api/blogs/:slug - Get single blog by slug
  app.get("/api/blogs/:slug", async (req: Request, res: Response) => {
    try {
      const { slug } = req.params;
      const blog = await storage.getBlogBySlug(slug);
      
      if (!blog) {
        res.status(404).json({ error: "Blog not found" });
        return;
      }
      
      res.json(blog);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch blog" });
    }
  });

  // DELETE /api/blogs/:id - Delete a blog post
  app.delete("/api/blogs/:id", async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteBlog(id);
      
      if (!deleted) {
        res.status(404).json({ error: "Blog not found" });
        return;
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete blog" });
    }
  });

  return httpServer;
}
