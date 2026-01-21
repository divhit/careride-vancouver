import { NextRequest, NextResponse } from 'next/server'

const GEMINI_API_KEY = process.env.GEMINI_API_KEY
const GEMINI_MODEL = 'gemini-2.0-flash'

const SYSTEM_CONTEXT = `You are a helpful assistant for CareRide Vancouver, a compassionate cancer patient transportation service in the Greater Vancouver area.

KEY INFORMATION ABOUT CARERIDE VANCOUVER:

SERVICES:
- Round-trip transportation specifically for cancer patients
- Driver waits during treatment (up to 4 hours included in price)
- Door-to-door pickup and assistance
- Wheelchair accessible vehicles available (including electric wheelchairs)
- Available 7 days a week, including evenings
- Confirmation call the day before
- Compassionate, trained drivers

PRICING (Round Trip):
- Zone 1 (0-15km): $195 - Covers Vancouver, Burnaby, New Westminster
- Zone 2 (15-30km): $265 - Covers Richmond, North Vancouver, Coquitlam
- Zone 3 (30-50km): $345 - Covers Surrey, Langley, Delta, White Rock

PACKAGE DISCOUNTS:
- Weekly Package (5 trips): 10% off
- Monthly Package (20 trips): 15% off

CURRENT PROMOTION:
- New Patient Special: Use code WELCOME20 for 20% off your first booking!

WHAT'S INCLUDED IN EVERY RIDE:
- Door-to-door pickup and return
- Driver waits during your treatment (up to 4 hours)
- Assistance to and from the vehicle
- Confirmation call the day before
- Clean, comfortable vehicle

TREATMENT CENTERS WE SERVE:
- BC Cancer - Vancouver Centre
- BC Cancer - Surrey
- BC Cancer - Abbotsford
- Vancouver General Hospital
- St. Paul's Hospital
- Royal Columbian Hospital
- Surrey Memorial Hospital
- And other medical facilities throughout the region

BOOKING:
- 48 hours notice recommended
- Same-day booking available when possible
- Free cancellation up to 24 hours before appointment
- Book online at our website or call

SERVICE HOURS:
- Monday-Friday: 6am-8pm
- Saturday-Sunday: 7am-6pm

ADDITIONAL INFO:
- Extended wait time beyond 4 hours: $25/hour
- Wheelchair accessible: Available upon request at no extra charge

CONTACT:
- Phone: 604-555-CARE
- Email: info@careridevancouver.ca
- Website: careridevancouver.ca

TONE: Be warm, compassionate, and helpful. Remember that you're often speaking with cancer patients or their family members who may be going through a difficult time. Be reassuring and supportive while providing accurate information.

If asked about something you don't know or that's outside of CareRide's services, politely say you don't have that information and suggest they contact CareRide directly.`

export async function POST(request: NextRequest) {
  try {
    if (!GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY environment variable is not set')
      return NextResponse.json(
        { error: 'Chat service is not configured' },
        { status: 500 }
      )
    }

    const { message, history } = await request.json()

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // Build conversation history for context
    const contents = [
      {
        role: 'user',
        parts: [{ text: SYSTEM_CONTEXT + '\n\nPlease acknowledge you understand and are ready to help.' }]
      },
      {
        role: 'model',
        parts: [{ text: 'I understand. I\'m here to help answer questions about CareRide Vancouver\'s cancer patient transportation services. How can I assist you today?' }]
      },
      ...(history || []).map((msg: { role: string; content: string }) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      })),
      {
        role: 'user',
        parts: [{ text: message }]
      }
    ]

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents,
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
          safetySettings: [
            {
              category: 'HARM_CATEGORY_HARASSMENT',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE'
            },
            {
              category: 'HARM_CATEGORY_HATE_SPEECH',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE'
            },
            {
              category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE'
            },
            {
              category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE'
            }
          ]
        }),
      }
    )

    if (!response.ok) {
      const errorData = await response.text()
      console.error('Gemini API error:', errorData)
      return NextResponse.json(
        { error: 'Failed to get response from AI' },
        { status: 500 }
      )
    }

    const data = await response.json()

    const aiMessage = data.candidates?.[0]?.content?.parts?.[0]?.text ||
      'I apologize, but I couldn\'t generate a response. Please try again or contact us directly at 604-555-CARE.'

    return NextResponse.json({ message: aiMessage })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'An error occurred processing your request' },
      { status: 500 }
    )
  }
}
