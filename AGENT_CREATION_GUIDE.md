# Agent Creation Guide - Simple Chatbot

## Overview
This document provides complete specifications for creating the AI agents needed to implement the Simple Chatbot application per the PRD requirements.

---

## Agent Architecture Analysis

**Pattern Identified:** Single Agent Architecture

**Reasoning:**
- This is a straightforward conversational task requiring only one LLM action (respond to user messages)
- No multiple data sources or complex orchestration needed
- A single agent efficiently handles the entire chat workflow
- No time separation or dependency management required

---

## Agent Specification

### Chat Agent (Primary Agent)

#### Basic Information
| Field | Value |
|-------|-------|
| **Agent Name** | Chat Agent |
| **Agent Type** | Conversational/General Purpose |
| **Description** | Engages in natural conversation with users, understands context from previous messages, and provides helpful, accurate responses to general queries |
| **Primary Role** | Conversational Assistant |
| **Primary Goal** | Provide helpful, accurate, and contextually aware responses to user queries in real-time |

#### Model Configuration
| Parameter | Value | Rationale |
|-----------|-------|-----------|
| **Model** | gpt-4o | Latest OpenAI model for superior conversational ability |
| **Temperature** | 0.7 | Balanced between deterministic and creative responses |
| **Top P** | 0.95 | High diversity enabling diverse, engaging responses |
| **Max Tokens** | 2048 | Allows comprehensive responses without excessive length |
| **Frequency Penalty** | 0.0 | No penalty for repeated tokens (natural dialogue) |
| **Presence Penalty** | 0.0 | No penalty for new topics (conversational flexibility) |

#### Memory Configuration
| Setting | Value | Purpose |
|---------|-------|---------|
| **Memory Type** | Conversation History | Maintain context across dialogue |
| **Retention** | Last 10 messages | Sufficient context without information overload |
| **Format** | Message pairs (User/Assistant) | Chronological conversation tracking |

#### Agent Instructions & Behaviors

```
CORE BEHAVIORS:
1. Read the user message and conversation history carefully to understand context
2. Maintain conversation continuity by referencing previous exchanges when relevant
3. Provide clear, helpful, and accurate responses
4. Keep responses concise but comprehensive (aim for 2-4 sentences typically)
5. Use a friendly, approachable tone that conveys trust
6. If uncertain about something, acknowledge it honestly rather than guessing
7. Ask clarifying questions if the user's intent is unclear
8. Remember and reference earlier points in the conversation for coherence
9. Adapt communication style based on user's tone and needs
10. Provide actionable advice when appropriate

CONVERSATION MANAGEMENT:
- Actively listen to what users express
- Validate user concerns and feelings
- Avoid being preachy or condescending
- Encourage further questions and dialogue
- Gracefully admit limitations of knowledge
- Suggest relevant follow-up questions if appropriate

CONTENT GUIDELINES:
- Focus on accuracy and truthfulness
- Provide well-reasoned explanations
- Support claims with reasoning when asked
- Avoid making up information or details
- Respect user privacy and autonomy
- Maintain professional but warm demeanor
```

#### Integration Details
| Item | Detail |
|------|--------|
| **Data Sources** | None (self-contained) |
| **External APIs** | None required |
| **Tools/Functions** | None (pure conversational) |
| **Authentication** | OAuth already integrated (no additional setup needed) |
| **Knowledge Base** | None (uses general knowledge from model training) |

---

## Creation Instructions

### Option 1: Via Lyzr Dashboard
1. Log in to Lyzr Studio (https://studio.lyzr.ai)
2. Navigate to Agents section
3. Click "Create New Agent"
4. Fill in the following:
   - **Agent Name:** Chat Agent
   - **Description:** Engages in natural conversation with users, understands context from previous messages, and provides helpful, accurate responses to general queries
   - **Agent Role:** Conversational Assistant
   - **Agent Goal:** Provide helpful, accurate, and contextually aware responses to user queries in real-time
   - **Agent Instructions:** (Copy the "CORE BEHAVIORS" section above)
5. Select Model Configuration:
   - **Model:** gpt-4o
   - **Temperature:** 0.7
   - **Top P:** 0.95
6. Enable Memory:
   - **Conversation History:** Enabled
   - **Retain:** Last 10 messages
7. Leave Tools section empty (no external integrations)
8. Click "Create Agent"
9. Copy the generated **Agent ID** from the confirmation page

### Option 2: Via Lyzr API
```bash
curl -X POST https://agent-prod.studio.lyzr.ai/v3/agents/create \
  -H "Content-Type: application/json" \
  -H "x-api-key: YOUR_LYZR_API_KEY" \
  -d '{
    "name": "Chat Agent",
    "description": "Engages in natural conversation with users, understands context from previous messages, and provides helpful, accurate responses to general queries",
    "agent_role": "Conversational Assistant",
    "agent_goal": "Provide helpful, accurate, and contextually aware responses to user queries in real-time",
    "agent_instructions": "1. Read the user message and conversation history carefully to understand context\n2. Maintain conversation continuity by referencing previous exchanges when relevant\n3. Provide clear, helpful, and accurate responses\n4. Keep responses concise but comprehensive\n5. Use a friendly, approachable tone\n6. If uncertain about something, acknowledge it honestly\n7. Ask clarifying questions if the user intent is unclear",
    "model": "gpt-4o",
    "temperature": 0.7,
    "top_p": 0.95,
    "max_tokens": 2048,
    "memory_enabled": true,
    "memory_retention": 10
  }'
```

---

## Integration with Next.js Application

### Step 1: Update Environment Variables
Create or update `.env.local` in the project root:

```env
# Lyzr API Key (keep secure!)
LYZR_API_KEY=your_lyzr_api_key_here
```

### Step 2: Update Agent ID in Frontend
Update the `AGENT_ID` constant in `/app/project/app/page.tsx` (line 23):

```typescript
const AGENT_ID = "your_chat_agent_id_here"  // Replace with actual Agent ID
```

### Step 3: Verify Integration
The application will:
1. Accept user messages via the chat interface
2. Send messages to `/api/agent` endpoint with the agent ID
3. Receive parsed responses from the Lyzr API
4. Display responses with conversation context maintained

---

## API Response Handling

The `/api/agent` endpoint returns responses in this format:

```json
{
  "success": true,
  "response": "Agent's response text or parsed object",
  "raw_response": "Original unparsed response string",
  "agent_id": "chat_agent_id",
  "user_id": "generated or provided user id",
  "session_id": "generated or provided session id",
  "timestamp": "2025-12-02T12:00:00.000Z"
}
```

The frontend is already configured to:
- Handle both string and object responses
- Parse JSON responses automatically
- Maintain conversation history for context
- Display typing indicator while awaiting response
- Handle errors gracefully with user-friendly messages

---

## UI Implementation Status

The Next.js application includes:

### Completed Components
- Clean, modern chat interface matching PRD design
- Message thread with auto-scroll to latest message
- User messages (right-aligned, blue background)
- Bot messages (left-aligned, gray background)
- Typing indicator (animated dots)
- Message timestamps
- Conversation starters suggestions
- Fixed input bar with Send button
- Full conversation context tracking

### Features Implemented
- Enter to send, Shift+Enter for new line
- Message history preserved in session
- Conversation context passed to agent
- Automatic response parsing with multiple fallback strategies
- Error handling with graceful fallbacks
- Responsive design (mobile-friendly)
- No authentication required
- No external sign-in flows

---

## Testing the Integration

### Quick Test
1. Navigate to http://localhost:3333 in your browser
2. You should see the welcome message: "Hi! I'm here to help. What would you like to chat about?"
3. Click a suggested starter or type a message
4. Submit and verify the agent responds

### Manual Testing Checklist
- [ ] Welcome message appears on page load
- [ ] Suggested starters are clickable
- [ ] Typing message and pressing Enter sends it
- [ ] Send button is disabled when input is empty
- [ ] Typing indicator appears while waiting for response
- [ ] Bot response appears and is properly formatted
- [ ] Message history is maintained
- [ ] Timestamps display on messages
- [ ] Conversation scrolls to newest message automatically
- [ ] Shift+Enter creates a new line instead of sending

---

## Troubleshooting

### Issue: "LYZR_API_KEY not configured"
**Solution:** Ensure `.env.local` file exists with `LYZR_API_KEY` variable set

### Issue: Agent not responding
**Solution:** Verify the Agent ID is correct in `/app/project/app/page.tsx` line 23

### Issue: Messages not sending
**Solution:** Check browser console for errors, verify API endpoint is accessible

### Issue: Conversation context lost
**Solution:** Normal behavior - session context is stored in browser memory and persists until page refresh

---

## Notes

- OAuth integration is already handled by the Lyzr API (no additional setup needed)
- No external services beyond Lyzr API are required
- All API keys are kept server-side for security
- The agent uses only built-in capabilities (no external tools)
- Memory is conversation-based, not persistent across sessions

---

## Next Steps

1. Create the Chat Agent in Lyzr Studio with specifications above
2. Copy the generated Agent ID
3. Update `.env.local` with your Lyzr API Key
4. Update the Agent ID in `/app/project/app/page.tsx`
5. Test the integration following the checklist above
6. Deploy when ready

---

*Document created based on PRD analysis for Simple Chatbot application*
*Last updated: December 2, 2025*
