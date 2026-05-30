import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { playerId, categoryId } = body;

    if (!playerId || !categoryId) {
      return NextResponse.json({ error: 'Player ID and Category ID are required' }, { status: 400 });
    }

    // Deactivate any existing active sessions for this player
    await db.gameSession.updateMany({
      where: { playerId, isActive: true },
      data: { isActive: false },
    });

    const session = await db.gameSession.create({
      data: {
        playerId,
        categoryId,
        answeredQuestionIds: '',
        score: 0,
        correctCount: 0,
        questionCount: 0,
        isActive: true,
      },
    });

    return NextResponse.json(session, { status: 201 });
  } catch (error) {
    console.error('Error creating session:', error);
    return NextResponse.json({ error: 'Failed to create session' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, answeredQuestionId, addScore, isCorrect, endSession } = body;

    if (!id) {
      return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
    }

    const session = await db.gameSession.findUnique({ where: { id } });
    if (!session) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    const updateData: Record<string, unknown> = { updatedAt: new Date() };

    if (answeredQuestionId) {
      const existingIds = session.answeredQuestionIds
        ? session.answeredQuestionIds.split(',').filter(Boolean)
        : [];
      existingIds.push(answeredQuestionId);
      updateData.answeredQuestionIds = existingIds.join(',');
      updateData.questionCount = session.questionCount + 1;
    }

    if (addScore !== undefined) updateData.score = session.score + addScore;
    if (isCorrect !== undefined) updateData.correctCount = session.correctCount + (isCorrect ? 1 : 0);
    if (endSession) updateData.isActive = false;

    const updatedSession = await db.gameSession.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json(updatedSession);
  } catch (error) {
    console.error('Error updating session:', error);
    return NextResponse.json({ error: 'Failed to update session' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const playerId = searchParams.get('playerId');
    const categoryId = searchParams.get('categoryId');

    if (playerId && categoryId) {
      const session = await db.gameSession.findFirst({
        where: { playerId, categoryId, isActive: true },
        orderBy: { createdAt: 'desc' },
      });
      return NextResponse.json(session);
    }

    return NextResponse.json({ error: 'Player ID and Category ID are required' }, { status: 400 });
  } catch (error) {
    console.error('Error fetching session:', error);
    return NextResponse.json({ error: 'Failed to fetch session' }, { status: 500 });
  }
}
