import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getMe, updateProfile as updateProfileApi } from '../../api/client'

const loadUser = () => {
  try {
    const saved = localStorage.getItem('skillsphere_user')
    if (saved) return JSON.parse(saved)
  } catch {}
  return null
}

const saveUser = (user) => {
  try {
    if (user) localStorage.setItem('skillsphere_user', JSON.stringify(user))
    else localStorage.removeItem('skillsphere_user')
  } catch {}
}

const initialState = {
  user: loadUser(),
  status: 'idle',
  error: null,
}

export const fetchMe = createAsyncThunk('auth/fetchMe', async (_, { rejectWithValue }) => {
  try {
    const { data } = await getMe()
    return data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch user')
  }
})

export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await updateProfileApi(payload)
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update')
    }
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth(state, action) {
      state.user = action.payload
      saveUser(action.payload)
    },
    logout(state) {
      state.user = null
      localStorage.removeItem('skillsphere_token')
      saveUser(null)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.user = { ...action.payload, id: action.payload._id }
        saveUser(state.user)
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        const u = action.payload
        state.user = { ...state.user, ...u, id: u.id || u._id || state.user?.id }
        saveUser(state.user)
      })
  },
})

export const { setAuth, logout } = authSlice.actions
export const selectUser = (state) => state.auth.user
export const selectIsAuthenticated = (state) => !!state.auth.user

export default authSlice.reducer
