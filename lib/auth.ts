import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { authConfig } from '@/auth.config';

// 注意: 这里的 bcrypt 需要手动安装 npm install bcryptjs
// import bcrypt from 'bcryptjs'; 
// 为了简化演示，这里暂时使用明文比较或模拟比较，实际生产必须 hash

export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);

        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;
          const user = await prisma.user.findUnique({ where: { email } });
          if (!user) return null;
          
          // 实际项目使用: const passwordsMatch = await bcrypt.compare(password, user.password);
          const passwordsMatch = password === user.password; 

          if (passwordsMatch) return user;
        }
        console.log('Invalid credentials');
        return null;
      },
    }),
  ],
});
