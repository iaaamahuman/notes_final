import { 
  type User, type InsertUser, type Note, type InsertNote, type NoteWithUploader,
  type Rating, type InsertRating, type Comment, type InsertComment,
  type Bookmark, type InsertBookmark, type Collection, type InsertCollection,
  type NoteWithDetails, type CommentWithUser, type RatingWithUser,
  type UserProfile, type CollectionWithNotes,
  users, notes, ratings, comments, bookmarks, follows, collections, collectionNotes
} from "@shared/schema";

// In-memory user and note storage for development
const usersMap = new Map<string, User>();
const notesMap = new Map<string, Note>();
import { randomUUID } from "crypto";


class InMemoryStorage {
  async getFeaturedNotes(): Promise<NoteWithUploader[]> {
    // For demo, return all notes as featured
    return this.getAllNotes();
  }

  async getRecentNotes(): Promise<NoteWithUploader[]> {
    // For demo, return all notes as recent
    return this.getAllNotes();
  }

  async getNoteWithDetails(id: string, userId?: string): Promise<NoteWithUploader | undefined> {
    // For demo, return note with uploader
    return this.getNoteWithUploader(id);
  }
  async getUser(id: string): Promise<User | undefined> {
    return usersMap.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    for (const user of usersMap.values()) {
      if (user.username === username) return user;
    }
    return undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    for (const user of usersMap.values()) {
      if (user.email === email) return user;
    }
    return undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      id,
      username: insertUser.username,
      email: insertUser.email,
      password: insertUser.password,
      avatar: insertUser.avatar ?? null,
      bio: insertUser.bio ?? null,
      university: insertUser.university ?? null,
      major: insertUser.major ?? null,
      year: insertUser.year ?? null,
      reputation: 0,
      totalUploads: 0,
      totalDownloads: 0,
      createdAt: new Date(),
    };
    usersMap.set(id, user);
    return user;
  }

  async updateUserProfile(id: string, updates: Partial<InsertUser>): Promise<User> {
    const user = await this.getUser(id);
    if (!user) throw new Error("User not found");
    Object.assign(user, updates);
    usersMap.set(id, user);
    return user;
  }

  async getUserProfile(id: string): Promise<UserProfile | undefined> {
    const user = await this.getUser(id);
    if (!user) return undefined;
    return {
      ...user,
      followersCount: 0,
      followingCount: 0,
      notesCount: 0,
      isFollowing: false,
    };
  }

  async getNote(id: string): Promise<Note | undefined> {
    return notesMap.get(id);
  }

  async getNoteWithUploader(id: string): Promise<NoteWithUploader | undefined> {
    const note = notesMap.get(id);
    if (!note) return undefined;
    const uploader = usersMap.get(note.uploaderId);
    return {
      ...note,
      uploader: uploader ? {
        id: uploader.id,
        username: uploader.username,
        avatar: uploader.avatar ?? undefined,
        reputation: uploader.reputation,
      } : {
        id: note.uploaderId,
        username: "Unknown",
        avatar: undefined,
        reputation: 0,
      },
      cloudinaryUrl: (note as any).cloudinaryUrl ?? undefined,
    };
  }

  async getAllNotes(): Promise<NoteWithUploader[]> {
    return Array.from(notesMap.values()).map(note => {
      const uploader = usersMap.get(note.uploaderId);
      return {
        ...note,
        uploader: uploader ? {
          id: uploader.id,
          username: uploader.username,
          avatar: uploader.avatar ?? undefined,
          reputation: uploader.reputation,
        } : {
          id: note.uploaderId,
          username: "Unknown",
          avatar: undefined,
          reputation: 0,
        },
        cloudinaryUrl: (note as any).cloudinaryUrl ?? undefined,
      };
    });
  }

  async getNotesByUser(userId: string): Promise<NoteWithUploader[]> {
    return [];
  }

  async searchNotes(query: string): Promise<NoteWithUploader[]> {
    return [];
  }

  async createNote(insertNote: InsertNote): Promise<Note> {
    const id = randomUUID();
  const note: Note = {
      id,
      title: insertNote.title,
      description: insertNote.description ?? null,
      subject: insertNote.subject,
      tags: insertNote.tags ?? null,
      course: insertNote.course ?? null,
      professor: insertNote.professor ?? null,
      semester: insertNote.semester ?? null,
      fileType: insertNote.fileType,
      fileName: insertNote.fileName,
      fileSize: insertNote.fileSize,
      filePath: insertNote.filePath,
  // @ts-ignore: allow cloudinaryUrl for in-memory
  cloudinaryUrl: (insertNote as any).cloudinaryUrl ?? undefined,
      thumbnailPath: insertNote.thumbnailPath ?? null,
      uploaderId: insertNote.uploaderId,
      downloads: 0,
      views: 0,
      rating: "0",
      ratingCount: 0,
      isFeatured: false,
      isPublic: insertNote.isPublic ?? true,
      createdAt: new Date(),
    };
    notesMap.set(id, note);
    return note;
  }

  async updateNote(id: string, updates: Partial<InsertNote>): Promise<Note> {
    return {
      id,
      ...updates,
      downloads: 0,
      views: 0,
      rating: "0",
      ratingCount: 0,
      isFeatured: false,
      isPublic: true,
      createdAt: new Date(),
    } as Note;
  }

  async incrementDownloads(id: string): Promise<void> {
    return;
  }

  async incrementViews(id: string): Promise<void> {
    return;
  }

  async createRating(insertRating: InsertRating): Promise<Rating> {
    return {
      id: "",
      noteId: insertRating.noteId,
      userId: insertRating.userId,
      rating: insertRating.rating,
      review: insertRating.review ?? null,
      createdAt: new Date(),
    };
  }

  async getUserRating(noteId: string, userId: string): Promise<Rating | undefined> {
    return undefined;
  }

  async getNoteRatings(noteId: string): Promise<RatingWithUser[]> {
    return [];
  }

  async updateRating(id: string, rating: number, review?: string): Promise<Rating> {
    return {
      id,
      noteId: "",
      userId: "",
      rating,
      review: review ?? null,
      createdAt: new Date(),
    };
  }

  async createComment(insertComment: InsertComment): Promise<Comment> {
    return {
      id: "",
      noteId: insertComment.noteId,
      userId: insertComment.userId,
      content: insertComment.content,
      parentId: insertComment.parentId ?? null,
      createdAt: new Date(),
    };
  }

  async getNoteComments(noteId: string): Promise<CommentWithUser[]> {
    return [];
  }

  async getCommentReplies(parentId: string): Promise<CommentWithUser[]> {
    return [];
  }

  async updateComment(id: string, content: string): Promise<Comment> {
    return {
      id,
      noteId: "",
      userId: "",
      content,
      parentId: null,
      createdAt: new Date(),
    };
  }

  async deleteComment(id: string): Promise<void> {
    return;
  }

  async createBookmark(insertBookmark: InsertBookmark): Promise<Bookmark> {
    return {
      id: "",
      noteId: insertBookmark.noteId,
      userId: insertBookmark.userId,
      createdAt: new Date(),
    };
  }

  async removeBookmark(noteId: string, userId: string): Promise<void> {
    return;
  }

  async getUserBookmarks(userId: string): Promise<NoteWithUploader[]> {
    return [];
  }

  async isBookmarked(noteId: string, userId: string): Promise<boolean> {
    return false;
  }

  async createCollection(insertCollection: InsertCollection): Promise<Collection> {
    return {
      id: "",
      name: insertCollection.name,
      description: insertCollection.description ?? null,
      userId: insertCollection.userId,
      isPublic: insertCollection.isPublic ?? false,
      createdAt: new Date(),
    };
  }

  async getUserCollections(userId: string): Promise<CollectionWithNotes[]> {
    return [];
  }

  async getCollection(id: string): Promise<CollectionWithNotes | undefined> {
    return undefined;
  }

  async addNoteToCollection(collectionId: string, noteId: string): Promise<void> {
    return;
  }

  async removeNoteFromCollection(collectionId: string, noteId: string): Promise<void> {
    return;
  }

  async updateCollection(id: string, updates: Partial<InsertCollection>): Promise<Collection> {
    return {
      id,
      name: "",
      description: null,
      userId: "",
      isPublic: false,
      createdAt: new Date(),
    };
  }

  async deleteCollection(id: string): Promise<void> {
    return;
  }

  async followUser(followerId: string, followingId: string): Promise<void> {
    return;
  }

  async unfollowUser(followerId: string, followingId: string): Promise<void> {
    return;
  }

  async isFollowing(followerId: string, followingId: string): Promise<boolean> {
    return false;
  }

  async getUserFollowers(userId: string): Promise<UserProfile[]> {
    return [];
  }

  async getUserFollowing(userId: string): Promise<UserProfile[]> {
    return [];
  }
}
export const storage = new InMemoryStorage();
