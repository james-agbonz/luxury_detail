import { NextRequest, NextResponse } from 'next/server';
import { IncomingWebhook } from '@slack/webhook';
import { bookingSchema } from '@/lib/bookingSchema';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate the request body
    const validatedData = bookingSchema.parse(body);

    // Send to Slack webhook if URL is configured
    const slackWebhookUrl = process.env.SLACK_WEBHOOK_URL;

    if (slackWebhookUrl) {
      const webhook = new IncomingWebhook(slackWebhookUrl);

      await webhook.send({
        text: '🎯 New Booking Request',
        blocks: [
          {
            type: 'header',
            text: {
              type: 'plain_text',
              text: '🎯 New Booking Request',
              emoji: true,
            },
          },
          {
            type: 'section',
            fields: [
              {
                type: 'mrkdwn',
                text: `*Service:*\n${validatedData.service}`,
              },
              {
                type: 'mrkdwn',
                text: `*Preferred Date:*\n${validatedData.preferredDate || 'Not specified'}`,
              },
            ],
          },
          {
            type: 'section',
            fields: [
              {
                type: 'mrkdwn',
                text: `*Name:*\n${validatedData.name}`,
              },
              {
                type: 'mrkdwn',
                text: `*Email:*\n${validatedData.email}`,
              },
            ],
          },
          {
            type: 'section',
            fields: [
              {
                type: 'mrkdwn',
                text: `*Phone:*\n${validatedData.phone}`,
              },
              {
                type: 'mrkdwn',
                text: `*Preferred Contact:*\n${validatedData.preferredContact}`,
              },
            ],
          },
          {
            type: 'section',
            text: {
              type: 'mrkdwn',
              text: `*Location:*\n${validatedData.location}`,
            },
          },
          {
            type: 'section',
            text: {
              type: 'mrkdwn',
              text: `*Description:*\n${validatedData.description}`,
            },
          },
        ],
      });
    }

    // TODO: Also save to database or send email notification

    return NextResponse.json(
      { message: 'Booking request submitted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing booking:', error);
    return NextResponse.json(
      { error: 'Failed to process booking request' },
      { status: 500 }
    );
  }
}
