import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  conversations: {}, // { [conversationId]: { participants: [id1, id2], messages: [] } }
  activeConversation: null,
}

const getConversationId = (id1, id2) => {
  return [id1, id2].sort().join('-')
}

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    sendMessage(state, action) {
      const { from, to, text } = action.payload
      const cid = getConversationId(from, to)
      if (!state.conversations[cid]) {
        state.conversations[cid] = {
          participants: [from, to],
          messages: [],
        }
      }
      state.conversations[cid].messages.push({
        id: nanoid(),
        from,
        to,
        text: text.trim(),
        createdAt: Date.now(),
      })
    },
    setActiveConversation(state, action) {
      state.activeConversation = action.payload // { userId, userName, userPhoto }
    },
    closeConversation(state) {
      state.activeConversation = null
    },
  },
})

export const { sendMessage, setActiveConversation, closeConversation } =
  chatSlice.actions

export const selectConversation = (from, to) => (state) => {
  const cid = getConversationId(from, to)
  return state.chat.conversations[cid]?.messages || []
}

export const selectActiveConversation = (state) => state.chat.activeConversation

export default chatSlice.reducer
