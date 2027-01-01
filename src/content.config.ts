import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    year: z.string(),
    eyebrow: z.string(),
    caseNumber: z.string(),
    format: z.string(),
    delivery: z.string(),
    objective: z.string(),
    heroNote: z.string(),
    heroVideo: z.string().optional(),
    heroLabel: z.string().optional(),
    heroAspect: z.string().optional(),
    tools: z.string().optional(),
    nextProject: z.string().optional(),
    heroPoster: z.string().optional(),
    playLook: z.enum(['clear', 'light']).optional(), // 'clear' — прозрачная кнопка Play на всех роликах страницы; 'light' — сразу светлая, как при наведении (Abstract Forms, 04.12.2026)
    verticalPlayX: z.string().optional(), // 28.11.2026: кнопка Play левее/правее центра на вертикальной заставке
    verticalPlayY: z.string().optional(), // высота кнопки Play на вертикальной заставке (без уменьшения кнопки)
    heroPlayY: z.string().optional(), // высота кнопки Play на заставке (напр. '90%'), если по центру она закрывает продукт
    verticalPoster: z.string().optional(),
    verticalVideo: z.string().optional(),
    extraVideo: z.string().optional(), // 29.11.2026: третий ролик под разворотом (напр. русская вертикальная версия)
    extraPoster: z.string().optional(),
    extraLabel: z.string().optional(),
    verticalEyebrow: z.string().optional(),
    verticalTitle: z.string().optional(),
    verticalCaption: z.string().optional(),
    coverImage: z.string().optional(),
    homeTitle: z.string().optional(), // название под обложкой на главной, если отличается от title
    homeSubtitle: z.string().optional(), // подпись под названием на главной (по умолчанию eyebrow)
    coverWide: z.string().optional(), // обложка 16:10 для карточки Next (если основная обложка — мозаика другого формата)
    coverSquare: z.string().optional(), // обложка 1:1 для телефона на главной (если основная 3:4 плохо режется в квадрат)
    previewVideo: z.string().optional(), // короткая беззвучная петля 16:10 для живого превью в Next project
    pageLayout: z.enum(['classic', 'stacked']).optional(),
    homeShape: z.enum(['wide', 'tall']).optional(), // 01.01.2027 (по просьбе): форма карточки на главной не зависит от места — обложка та же, меняется только сторона
    coverAspect: z.string().optional(), // 01.01.2027 (по просьбе): «9/16», «16/9» — утверждённая обложка показывается целиком, рамка карточки подстраивается под неё
    coverTall: z.string().optional(), // 01.12.2026: обложка 3:4 для узкой карточки справа на главной
    homeOrder: z.number().optional(), // 01.12.2026 (по просьбе): место на главной; без него — прежний порядок после закреплённых
  }),
});

export const collections = { projects };