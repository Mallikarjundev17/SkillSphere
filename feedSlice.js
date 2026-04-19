import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import {
  getPosts,
  createPost as createPostApi,
  updatePost as updatePostApi,
  deletePost as deletePostApi,
  togglePostLike as togglePostLikeApi,
} from '../../api/client'

const mapPost = (p) => ({
  ...p,
  id: p.id || p._id,
  authorId: (p.authorId || p.author?._id)?.toString?.() || p.authorId,
  createdAt: p.createdAt?.$date ? p.createdAt.$date : (typeof p.createdAt === 'number' ? p.createdAt : new Date(p.createdAt).getTime()),
})

export const fetchPosts = createAsyncThunk('feed/fetchPosts', async (_, { rejectWithValue }) => {
  try {
    const { data } = await getPosts()
    return Array.isArray(data) ? data.map(mapPost) : []
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch posts')
  }
})

export const createPost = createAsyncThunk(
  'feed/createPost',
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await createPostApi(payload)
      return mapPost(data)
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to create post')
    }
  }
)

export const updatePost = createAsyncThunk(
  'feed/updatePost',
  async ({ id, ...payload }, { rejectWithValue }) => {
    try {
      const { data } = await updatePostApi(id, payload)
      return mapPost(data)
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update post')
    }
  }
)

export const deletePost = createAsyncThunk(
  'feed/deletePost',
  async (id, { rejectWithValue }) => {
    try {
      await deletePostApi(id)
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete post')
    }
  }
)

export const toggleHrLike = createAsyncThunk(
  'feed/toggleHrLike',
  async (postId, { rejectWithValue }) => {
    try {
      const { data } = await togglePostLikeApi(postId)
      return { postId, ...data }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to like')
    }
  }
)

const feedSlice = createSlice({
  name: 'feed',
  initialState: { posts: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.posts = action.payload
        state.status = 'succeeded'
      })
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.posts.unshift(action.payload)
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        const idx = state.posts.findIndex((p) => p.id === action.payload.id || p._id === action.payload.id)
        if (idx >= 0) state.posts[idx] = { ...state.posts[idx], ...action.payload }
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.posts = state.posts.filter((p) => (p.id || p._id) !== action.payload)
      })
      .addCase(toggleHrLike.fulfilled, (state, action) => {
        const post = state.posts.find((p) => (p.id || p._id) === action.payload.postId)
        if (post) {
          post.likedByHr = action.payload.likedByHr
          post.likes = action.payload.likes
        }
      })
  },
})

export const selectFeedPosts = (state) => state.feed.posts
export const selectFeedStatus = (state) => state.feed.status

export default feedSlice.reducer
