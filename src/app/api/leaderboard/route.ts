import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Prisma } from '@prisma/client';

export async function GET() {
  try {
    const topPlayers = await db.player.findMany({
      orderBy: [
        { totalScore: 'desc' as Prisma.SortOrder },
        { correctAnswers: 'desc' as Prisma.SortOrder },
      ],
      take: 100,
    });

    const leaderboard = topPlayers.map((player, index) => ({
      ...player,
      rank: index + 1,
    }));

    return NextResponse.json(leaderboard);
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return NextResponse.json({ error: 'Failed to fetch leaderboard' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    if (type === 'all') {
      // Delete all sessions and reset all player scores
      await db.gameSession.deleteMany({});
      await db.player.updateMany({
        data: {
          totalScore: 0,
          correctAnswers: 0,
          totalAnswers: 0,
        },
      });
      return NextResponse.json({ success: true, message: 'All data cleared' });
    }

    if (type === 'scores') {
      // Just reset scores, keep players
      await db.gameSession.deleteMany({});
      await db.player.updateMany({
        data: {
          totalScore: 0,
          correctAnswers: 0,
          totalAnswers: 0,
        },
      });
      return NextResponse.json({ success: true, message: 'Scores reset' });
    }

    // Default: delete sessions and reset scores
    await db.gameSession.deleteMany({});
    await db.player.updateMany({
      data: {
        totalScore: 0,
        correctAnswers: 0,
        totalAnswers: 0,
      },
    });
    return NextResponse.json({ success: true, message: 'Leaderboard reset' });
  } catch (error) {
    console.error('Error resetting leaderboard:', error);
    return NextResponse.json({ error: 'Failed to reset leaderboard' }, { status: 500 });
  }
}
