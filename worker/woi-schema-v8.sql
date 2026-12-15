-- WOI v8: әкімші бір мұғалімді уақытша бұғаттай алуы үшін users кестесіне бір баған қосылады.
-- Ештеңе өшірілмейді, бар жолдар өзгермейді (бәріне disabled = 0).
ALTER TABLE users ADD COLUMN disabled INTEGER NOT NULL DEFAULT 0;

-- Алғашқы әкімші: Жанерке Беріктің бар аккаунты (логин zhanerkeberik) әкімші болады.
-- Мұны v8 Worker іске қосылғаннан КЕЙІН орындаңыз (v6 әкімшіні мұғалім деп танымайды).
UPDATE users SET role = 'admin' WHERE login = 'zhanerkeberik';

-- Қайтару керек болса: UPDATE users SET role = 'teacher' WHERE login = 'zhanerkeberik';
