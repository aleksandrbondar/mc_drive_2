import Image from 'next/image';
import styles from './GridList.module.css';
import { useId } from 'react';

interface ListItem {
  id: number;
  imageSrc: string;
  title: string;
  description: string;
}

interface GridListProps {
  list: ListItem[];
  dataGsapId: string;
  className?: string;
}

export function GridList({ list, className, dataGsapId }: GridListProps) {
  const id = useId();
  return (
    <div className={className ? `${styles.wrapper} ${className}` : styles.wrapper}>
      <ul className={styles.list}>

        {list.map(item => (
          <li aria-labelledby={id} key={item.id} className={styles.item} data-gsap-id={dataGsapId}>
            <h3 id={id} className={styles.title}>{item.title}</h3>
            <Image
              className={styles.image}
              src={item.imageSrc}
              alt={item.title}
              width={200}
              height={200}
            />
            <p className={styles.description}>{item.description}</p>
          </li>
        ))}

      </ul>
    </div>
  )
}