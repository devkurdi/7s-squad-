import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST() {
  try {
    // Seed categories
    const science = await db.category.upsert({
      where: { name: 'زانستی' },
      update: {},
      create: { name: 'زانستی', nameKu: 'زانستی' },
    });

    const religious = await db.category.upsert({
      where: { name: 'ئایینی' },
      update: {},
      create: { name: 'ئایینی', nameKu: 'ئایینی' },
    });

    const general = await db.category.upsert({
      where: { name: 'گشتی' },
      update: {},
      create: { name: 'گشتی', nameKu: 'گشتی' },
    });

    // Seed some questions
    const questions = [
      {
        text: 'چی گەورەترین هەسارەیە لە کۆمەڵەی خۆردا؟',
        textKu: 'چی گەورەترین هەسارەیە لە کۆمەڵەی خۆردا؟',
        optionA: 'زەوی', optionAKu: 'زەوی',
        optionB: 'هورمز', optionBKu: 'هورمز',
        optionC: 'موشتەری', optionCKu: 'موشتەری',
        optionD: 'کەیوان', optionDKu: 'کەیوان',
        correctAnswer: 'C',
        categoryId: science.id,
      },
      {
        text: 'ئاوی هەڵقوڵین لە چ پلەیەکدا دەبێت؟',
        textKu: 'ئاوی هەڵقوڵین لە چ پلەیەکدا دەبێت؟',
        optionA: '٥٠ پلە', optionAKu: '٥٠ پلە',
        optionB: '١٠٠ پلە', optionBKu: '١٠٠ پلە',
        optionC: '٢٠٠ پلە', optionCKu: '٢٠٠ پلە',
        optionD: '٠ پلە', optionDKu: '٠ پلە',
        correctAnswer: 'B',
        categoryId: science.id,
      },
      {
        text: 'چەند هەسارە هەیە لە کۆمەڵەی خۆردا؟',
        textKu: 'چەند هەسارە هەیە لە کۆمەڵەی خۆردا؟',
        optionA: '٧', optionAKu: '٧',
        optionB: '٨', optionBKu: '٨',
        optionC: '٩', optionCKu: '٩',
        optionD: '١٠', optionDKu: '١٠',
        correctAnswer: 'B',
        categoryId: science.id,
      },
      {
        text: 'سوورەتی فاتیحە چەند ئایەتی هەیە؟',
        textKu: 'سوورەتی فاتیحە چەند ئایەتی هەیە؟',
        optionA: '٥', optionAKu: '٥',
        optionB: '٦', optionBKu: '٦',
        optionC: '٧', optionCKu: '٧',
        optionD: '٨', optionDKu: '٨',
        correctAnswer: 'C',
        categoryId: religious.id,
      },
      {
        text: 'سوورەتی بەقەرە چەند ئایەتی هەیە؟',
        textKu: 'سوورەتی بەقەرە چەند ئایەتی هەیە؟',
        optionA: '٢٨٥', optionAKu: '٢٨٥',
        optionB: '٢٨٦', optionBKu: '٢٨٦',
        optionC: '٢٨٧', optionCKu: '٢٨٧',
        optionD: '٢٨٨', optionDKu: '٢٨٨',
        correctAnswer: 'B',
        categoryId: religious.id,
      },
      {
        text: 'پایتەختی عێراق چییە؟',
        textKu: 'پایتەختی عێراق چییە؟',
        optionA: 'هەولێر', optionAKu: 'هەولێر',
        optionB: 'بەغدا', optionBKu: 'بەغدا',
        optionC: 'بەسرە', optionCKu: 'بەسرە',
        optionD: 'کەرکووک', optionDKu: 'کەرکووک',
        correctAnswer: 'B',
        categoryId: general.id,
      },
      {
        text: 'چ وڵاتێک گەورەترین وڵاتی جیهانە بە ڕووبەرەوە؟',
        textKu: 'چ وڵاتێک گەورەترین وڵاتی جیهانە بە ڕووبەرەوە؟',
        optionA: 'چین', optionAKu: 'چین',
        optionB: 'ئەمریکا', optionBKu: 'ئەمریکا',
        optionC: 'ڕووسیا', optionCKu: 'ڕووسیا',
        optionD: 'کەنەدا', optionDKu: 'کەنەدا',
        correctAnswer: 'C',
        categoryId: general.id,
      },
      {
        text: 'خۆر لە چاوهەڵێکە دێت؟',
        textKu: 'خۆر لە چاوهەڵێکە دێت؟',
        optionA: 'ڕۆژهەڵات', optionAKu: 'ڕۆژهەڵات',
        optionB: 'ڕۆژئاوا', optionBKu: 'ڕۆژئاوا',
        optionC: 'باکوور', optionCKu: 'باکوور',
        optionD: 'باشوور', optionDKu: 'باشوور',
        correctAnswer: 'A',
        categoryId: science.id,
      },
    ];

    for (const q of questions) {
      const existing = await db.question.findFirst({
        where: { text: q.text, categoryId: q.categoryId },
      });
      if (!existing) {
        await db.question.create({ data: q });
      }
    }

    return NextResponse.json({ success: true, message: 'Data seeded successfully' });
  } catch (error) {
    console.error('Error seeding data:', error);
    return NextResponse.json({ error: 'Failed to seed data' }, { status: 500 });
  }
}
