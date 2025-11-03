import { Request, Response } from 'express';

export function renderChat(req: Request, res: Response) {
  const rooms = [
    { id: 'general', name: 'General' },
    { id: 'deportes', name: 'Deportes' },
    { id: 'musica', name: 'Música' },
    { id: 'tecnologia', name: 'Tecnología' }
  ];
  res.render('chat', { rooms });
}
