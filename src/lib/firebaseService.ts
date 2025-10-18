import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  Timestamp 
} from 'firebase/firestore'
import { db } from './firebase'
import { BlogPost, Character, WorldView, Comment } from '@/types'

// Blog Posts
export const blogService = {
  // Get all published posts
  async getPublishedPosts(): Promise<BlogPost[]> {
    const q = query(
      collection(db, 'blogPosts'),
      where('isPublished', '==', true),
      orderBy('publishedAt', 'desc')
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      publishedAt: doc.data().publishedAt.toDate(),
      updatedAt: doc.data().updatedAt.toDate(),
    })) as BlogPost[]
  },

  // Get posts by volume
  async getPostsByVolume(volume: string): Promise<BlogPost[]> {
    const q = query(
      collection(db, 'blogPosts'),
      where('volume', '==', volume),
      where('isPublished', '==', true),
      orderBy('chapterNumber', 'asc')
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      publishedAt: doc.data().publishedAt.toDate(),
      updatedAt: doc.data().updatedAt.toDate(),
    })) as BlogPost[]
  },

  // Get single post
  async getPost(id: string): Promise<BlogPost | null> {
    const docRef = doc(db, 'blogPosts', id)
    const docSnap = await getDoc(docRef)
    
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data(),
        publishedAt: docSnap.data().publishedAt.toDate(),
        updatedAt: docSnap.data().updatedAt.toDate(),
      } as BlogPost
    }
    return null
  },

  // Create new post
  async createPost(post: Omit<BlogPost, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'blogPosts'), {
      ...post,
      publishedAt: Timestamp.fromDate(post.publishedAt),
      updatedAt: Timestamp.fromDate(post.updatedAt),
    })
    return docRef.id
  },

  // Update post
  async updatePost(id: string, post: Partial<BlogPost>): Promise<void> {
    const docRef = doc(db, 'blogPosts', id)
    const updateData = { ...post }
    
    if (post.publishedAt) {
      updateData.publishedAt = Timestamp.fromDate(post.publishedAt)
    }
    if (post.updatedAt) {
      updateData.updatedAt = Timestamp.fromDate(post.updatedAt)
    }
    
    await updateDoc(docRef, updateData)
  },

  // Delete post
  async deletePost(id: string): Promise<void> {
    const docRef = doc(db, 'blogPosts', id)
    await deleteDoc(docRef)
  },
}

// Characters
export const characterService = {
  // Get all characters
  async getCharacters(): Promise<Character[]> {
    const q = query(
      collection(db, 'characters'),
      orderBy('importance', 'asc'),
      orderBy('name', 'asc')
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Character[]
  },

  // Get main characters
  async getMainCharacters(): Promise<Character[]> {
    const q = query(
      collection(db, 'characters'),
      where('importance', '==', 'main'),
      orderBy('name', 'asc')
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Character[]
  },

  // Create character
  async createCharacter(character: Omit<Character, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'characters'), character)
    return docRef.id
  },

  // Update character
  async updateCharacter(id: string, character: Partial<Character>): Promise<void> {
    const docRef = doc(db, 'characters', id)
    await updateDoc(docRef, character)
  },

  // Delete character
  async deleteCharacter(id: string): Promise<void> {
    const docRef = doc(db, 'characters', id)
    await deleteDoc(docRef)
  },
}

// World Views
export const worldViewService = {
  // Get all world views
  async getWorldViews(): Promise<WorldView[]> {
    const q = query(
      collection(db, 'worldViews'),
      where('isActive', '==', true),
      orderBy('order', 'asc')
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as WorldView[]
  },

  // Get world views by category
  async getWorldViewsByCategory(category: string): Promise<WorldView[]> {
    const q = query(
      collection(db, 'worldViews'),
      where('category', '==', category),
      where('isActive', '==', true),
      orderBy('order', 'asc')
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as WorldView[]
  },

  // Create world view
  async createWorldView(worldView: Omit<WorldView, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'worldViews'), worldView)
    return docRef.id
  },

  // Update world view
  async updateWorldView(id: string, worldView: Partial<WorldView>): Promise<void> {
    const docRef = doc(db, 'worldViews', id)
    await updateDoc(docRef, worldView)
  },

  // Delete world view
  async deleteWorldView(id: string): Promise<void> {
    const docRef = doc(db, 'worldViews', id)
    await deleteDoc(docRef)
  },
}

// Comments
export const commentService = {
  // Get all approved comments
  async getApprovedComments(): Promise<Comment[]> {
    const q = query(
      collection(db, 'comments'),
      where('isApproved', '==', true),
      orderBy('createdAt', 'desc')
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt.toDate(),
    })) as Comment[]
  },

  // Get comments by post
  async getCommentsByPost(postId: string): Promise<Comment[]> {
    const q = query(
      collection(db, 'comments'),
      where('postId', '==', postId),
      where('isApproved', '==', true),
      orderBy('createdAt', 'desc')
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt.toDate(),
    })) as Comment[]
  },

  // Create comment
  async createComment(comment: Omit<Comment, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'comments'), {
      ...comment,
      createdAt: Timestamp.fromDate(comment.createdAt),
    })
    return docRef.id
  },

  // Approve comment
  async approveComment(id: string): Promise<void> {
    const docRef = doc(db, 'comments', id)
    await updateDoc(docRef, { isApproved: true })
  },

  // Delete comment
  async deleteComment(id: string): Promise<void> {
    const docRef = doc(db, 'comments', id)
    await deleteDoc(docRef)
  },
}

