import Link from 'next/link';
import { Button } from '@/components/ui';

export default function NotFound() {
  return (
    <section className='flex items-center h-[65vh] px-3 justify-center'>
      <div className='text-center'>
        <h1 className='mb-4 text-7xl tracking-tight font-extrabold lg:text-9xl text-primary'>
          404
        </h1>
        <p className='mb-4 text-3xl tracking-tight font-bold md:text-4xl'>
          Halaman tidak ditemukan
        </p>
        <p className='mb-4 text-lg font-light text-muted-foreground'>
          Maaf, halaman yang Anda cari tidak tersedia.{' '}
          <br className='hidden md:block' /> Silakan kembali ke halaman utama
          untuk menemukan konten lainnya.
        </p>
        <Button asChild className='my-4'>
          <Link href='/'>Kembali ke Beranda</Link>
        </Button>
      </div>
    </section>
  );
}
