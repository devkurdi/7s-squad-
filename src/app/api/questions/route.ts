import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get('categoryId');
    const excludeIds = searchParams.get('excludeIds');

    const where: Record<string, unknown> = {};
    if (categoryId) where.categoryId = categoryId;
    if (excludeIds) {
      const ids = excludeIds.split(',').filter(Boolean);
      if (ids.length > 0) {
        where.id = { notIn: ids };
      }
    }

    const questions = await db.question.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { category: true },
    });

    return NextResponse.json(questions);
  } catch (error) {
    console.error('Error fetching questions:', error);
    return NextResponse.json({ error: 'Failed to fetch questions' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, textKu, optionA, optionAKu, optionB, optionBKu, optionC, optionCKu, optionD, optionDKu, correctAnswer, categoryId } = body;

    if (!text || !optionA || !optionB || !optionC || !optionD || !correctAnswer || !categoryId) {
      return NextResponse.json({ error: 'All required fields must be provided' }, { status: 400 });
    }

    if (!['A', 'B', 'C', 'D'].includes(correctAnswer)) {
      return NextResponse.json({ error: 'Correct answer must be A, B, C, or D' }, { status: 400 });
    }

    const question = await db.question.create({
      data: {
        text,
        textKu: textKu || '',
        optionA,
        optionAKu: optionAKu || '',
        optionB,
        optionBKu: optionBKu || '',
        optionC,
        optionCKu: optionCKu || '',
        optionD,
        optionDKu: optionDKu || '',
        correctAnswer,
        categoryId,
      },
      include: { category: true },
    });

    return NextResponse.json(question, { status: 201 });
  } catch (error) {
    console.error('Error creating question:', error);
    return NextResponse.json({ error: 'Failed to create question' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Question ID is required' }, { status: 400 });
    }

    await db.question.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting question:', error);
    return NextResponse.json({ error: 'Failed to delete question' }, { status: 500 });
  }
}
