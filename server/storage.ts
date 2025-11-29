import { type User, type InsertUser, type Blog, type InsertBlog, type UpdateBlog, type BlogPreview } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createBlog(blog: InsertBlog): Promise<Blog>;
  updateBlog(id: string, blog: UpdateBlog): Promise<Blog | undefined>;
  getBlogById(id: string): Promise<Blog | undefined>;
  getBlogBySlug(slug: string): Promise<Blog | undefined>;
  getAllBlogs(publishedOnly?: boolean): Promise<BlogPreview[]>;
  deleteBlog(id: string): Promise<boolean>;
}

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private blogs: Map<string, Blog>;

  constructor() {
    this.users = new Map();
    this.blogs = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createBlog(insertBlog: InsertBlog): Promise<Blog> {
    const id = randomUUID();
    const now = new Date();
    const slug = insertBlog.slug || generateSlug(insertBlog.title);
    
    const blog: Blog = {
      id,
      title: insertBlog.title,
      slug,
      content: insertBlog.content,
      excerpt: insertBlog.excerpt || null,
      tags: insertBlog.tags || null,
      coverImage: insertBlog.coverImage || null,
      status: insertBlog.status || "draft",
      createdAt: now,
      updatedAt: now,
    };
    
    this.blogs.set(id, blog);
    return blog;
  }

  async updateBlog(id: string, updateData: UpdateBlog): Promise<Blog | undefined> {
    const blog = this.blogs.get(id);
    if (!blog) return undefined;
    
    const updatedBlog: Blog = {
      ...blog,
      ...updateData,
      updatedAt: new Date(),
    };
    
    this.blogs.set(id, updatedBlog);
    return updatedBlog;
  }

  async getBlogById(id: string): Promise<Blog | undefined> {
    return this.blogs.get(id);
  }

  async getBlogBySlug(slug: string): Promise<Blog | undefined> {
    return Array.from(this.blogs.values()).find((blog) => blog.slug === slug);
  }

  async getAllBlogs(publishedOnly = false): Promise<BlogPreview[]> {
    const allBlogs = Array.from(this.blogs.values());
    const filtered = publishedOnly
      ? allBlogs.filter((blog) => blog.status === "published")
      : allBlogs;
    
    return filtered
      .sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0))
      .map((blog) => ({
        title: blog.title,
        slug: blog.slug,
        excerpt: blog.excerpt,
        coverImage: blog.coverImage,
        tags: blog.tags,
      }));
  }

  async deleteBlog(id: string): Promise<boolean> {
    return this.blogs.delete(id);
  }
}

export const storage = new MemStorage();
