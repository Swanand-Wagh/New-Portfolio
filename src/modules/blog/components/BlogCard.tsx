import clsx from 'clsx';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { BsArrowRight as MoreIcon } from 'react-icons/bs';
import { HiOutlineClock as ClockIcon } from 'react-icons/hi';
import { TbCalendarBolt as DateIcon } from 'react-icons/tb';

import Breakline from '@/common/components/elements/Breakline';
import Card from '@/common/components/elements/Card';
import Image from '@/common/components/elements/Image';
import Tooltip from '@/common/components/elements/Tooltip';
import { formatDate } from '@/common/helpers';
import { BlogItemProps } from '@/common/types/blog';

const DEFAULT_IMAGE = '/images/placeholder.png';

const BlogCard = ({
  title,
  image,
  date,
  slug,
  excerpt,
  reading_time,
  tags,
  priority = false,
}: BlogItemProps & { priority?: boolean }) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const slideDownVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <Link href={`/blogs/${slug}`}>
      <Card
        className='group relative flex h-[400px] w-full flex-col rounded-lg border shadow-sm dark:border-neutral-800'
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className='relative h-[400px] overflow-hidden rounded-xl duration-500'>
          <Image
            src={image || DEFAULT_IMAGE}
            alt={title}
            fill={true}
            sizes='(max-width: 639px) calc(100vw - 4rem), (max-width: 853px) calc(50vw - 2.625rem), 384px'
            priority={priority}
            className='h-full w-full transform object-cover object-left transition-transform duration-300 group-hover:scale-105 group-hover:blur-sm'
          />
          <div className='absolute inset-0 bg-gradient-to-b from-black/20 to-black opacity-80 transition-opacity duration-300'></div>
        </div>

        <div className='absolute flex h-full flex-col justify-between space-y-4 p-5'>
          <div className='flex flex-wrap gap-2'>
            {tags?.map((tag) => (
              <div
                key={tag}
                className='rounded-full bg-neutral-900/50 px-2.5 py-1 font-code text-xs text-neutral-400'
              >
                <span className='mr-1 font-semibold'>#</span>
                {tag}
              </div>
            ))}
          </div>

          <div className='flex flex-col justify-end'>
            <div className='flex flex-col space-y-3'>
              <h3 className='text-lg font-medium font-sora text-neutral-100 group-hover:underline group-hover:underline-offset-4'>
                {title}
              </h3>
              <div className='flex items-center gap-1 text-neutral-400'>
                <DateIcon size={14} />
                <span className='ml-0.5 text-xs'>{formatDate(date)}</span>
              </div>
              <p className='text-sm leading-relaxed text-neutral-400'>
                {excerpt}
              </p>
            </div>
            <Breakline className='!border-neutral-700' />
            <div className='flex justify-between gap-4 px-0.5 text-neutral-400'>
              <Tooltip title='by Swanand Wagh'>
                <Image
                  src='/images/swanand.png'
                  alt='Swanand Wagh'
                  width={25}
                  height={25}
                  rounded='rounded-full'
                  className='rotate-3 border border-neutral-500'
                />
              </Tooltip>

              <motion.div
                variants={slideDownVariants}
                initial='visible'
                animate={isHovered ? 'hidden' : 'visible'}
                className={clsx('flex items-center gap-1', isHovered && 'hidden')}
              >
                <ClockIcon size={14} />
                <span className='ml-0.5 text-xs font-medium'>
                  {reading_time} MINS READ
                </span>
              </motion.div>
              <motion.div
                variants={slideDownVariants}
                initial='hidden'
                animate={isHovered ? 'visible' : 'hidden'}
                className={clsx(
                  'flex items-center gap-1',
                  !isHovered && 'hidden',
                )}
              >
                <span className='mr-0.5 text-xs font-medium'>READ MORE</span>
                <MoreIcon size={16} />
              </motion.div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default BlogCard;
