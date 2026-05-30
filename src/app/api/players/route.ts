import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Prisma } from '@prisma/client';

// POST - Register new account
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, password, avatarUrl, avatarType } = body;

    if (!name || name.trim() === '') {
      return NextResponse.json({ error: 'Player name is required' }, { status: 400 });
    }

    if (!password || password.trim() === '') {
      return NextResponse.json({ error: 'Password is required' }, { status: 400 });
    }

    // Check if name already exists
    const existing = await db.player.findUnique({ where: { name: name.trim() } });
    if (existing) {
      return NextResponse.json({ error: 'نافه ف ئه پێشتر كريه تۆمار' }, { status: 409 });
    }

    const player = await db.player.create({
      data: {
        name: name.trim(),
        password: password,
        avatarUrl: avatarUrl || '',
        avatarType: avatarType || 'default',
      },
    });

    return NextResponse.json(player, { status: 201 });
  } catch (error) {
    console.error('Error creating player:', error);
    return NextResponse.json({ error: 'Failed to create player' }, { status: 500 });
  }
}

// PUT - Login or update player
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, name, password, avatarUrl, avatarType, addScore, addCorrect, addTotal, action } = body;

    // LOGIN action
    if (action === 'login') {
      if (!name || !password) {
        return NextResponse.json({ error: 'ناف و نهيني ژمارا پيتفيه' }, { status: 400 });
      }
      const player = await db.player.findUnique({ where: { name: name.trim() } });
      if (!player) {
        return NextResponse.json({ error: 'نافه ف ئه نینه' }, { status: 404 });
      }
      if (player.password !== password) {
        return NextResponse.json({ error: 'نهێني ژمارا ته له خه' }, { status: 401 });
      }
      return NextResponse.json(player);
    }

    // DELETE account action (user self-delete with password)
    if (action === 'delete') {
      if (!name || !password) {
        return NextResponse.json({ error: 'ناف و نهيني ژمارا پيتفيه' }, { status: 400 });
      }
      const player = await db.player.findUnique({ where: { name: name.trim() } });
      if (!player) {
        return NextResponse.json({ error: 'نافه ف ئه نینه' }, { status: 404 });
      }
      if (player.password !== password) {
        return NextResponse.json({ error: 'نهێني ژمارا ته له خه' }, { status: 401 });
      }
      // Delete sessions first
      await db.gameSession.deleteMany({ where: { playerId: player.id } });
      await db.player.delete({ where: { id: player.id } });
      return NextResponse.json({ success: true, message: 'ئەکاونت ژێ چوو' });
    }

    // ADMIN DELETE account action (admin can delete by name without knowing password)
    if (action === 'adminDelete') {
      if (!name) {
        return NextResponse.json({ error: 'ناف پيتفيه' }, { status: 400 });
      }
      const player = await db.player.findUnique({ where: { name: name.trim() } });
      if (!player) {
        return NextResponse.json({ error: 'نافه ف ئه نینه' }, { status: 404 });
      }
      // Delete sessions first
      await db.gameSession.deleteMany({ where: { playerId: player.id } });
      await db.player.delete({ where: { id: player.id } });
      return NextResponse.json({ success: true, message: 'ئەکاونت ژێ چوو' });
    }

    // ADMIN LIST all accounts
    if (action === 'listAccounts') {
      const players = await db.player.findMany({
        select: { id: true, name: true, totalScore: true, correctAnswers: true, totalAnswers: true, avatarUrl: true, avatarType: true, createdAt: true },
        orderBy: { createdAt: 'desc' },
      });
      return NextResponse.json(players);
    }

    // Regular update
    if (!id) {
      return NextResponse.json({ error: 'Player ID is required' }, { status: 400 });
    }

    const existingPlayer = await db.player.findUnique({ where: { id } });
    if (!existingPlayer) {
      return NextResponse.json({ error: 'Player not found' }, { status: 404 });
    }

    const updateData: Record<string, unknown> = { updatedAt: new Date() };
    if (name !== undefined) updateData.name = name.trim();
    if (avatarUrl !== undefined) updateData.avatarUrl = avatarUrl;
    if (avatarType !== undefined) updateData.avatarType = avatarType;
    if (addScore !== undefined) updateData.totalScore = existingPlayer.totalScore + addScore;
    if (addCorrect !== undefined) updateData.correctAnswers = existingPlayer.correctAnswers + addCorrect;
    if (addTotal !== undefined) updateData.totalAnswers = existingPlayer.totalAnswers + addTotal;

    const player = await db.player.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json(player);
  } catch (error) {
    console.error('Error updating player:', error);
    return NextResponse.json({ error: 'Failed to update player' }, { status: 500 });
  }
}

// GET - Get player info
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      const player = await db.player.findUnique({ where: { id } });
      if (!player) {
        return NextResponse.json({ error: 'Player not found' }, { status: 404 });
      }

      // Calculate rank
      const rank = await db.player.count({
        where: {
          OR: [
            { totalScore: { gt: player.totalScore } },
            {
              totalScore: player.totalScore,
              correctAnswers: { gt: player.correctAnswers },
            },
          ],
        },
      });

      return NextResponse.json({ ...player, rank: rank + 1 });
    }

    return NextResponse.json({ error: 'Player ID is required' }, { status: 400 });
  } catch (error) {
    console.error('Error fetching player:', error);
    return NextResponse.json({ error: 'Failed to fetch player' }, { status: 500 });
  }
}
