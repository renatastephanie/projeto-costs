import loading from '../../assets/loading.svg';
import styles from './Loading.module.scss';

export const Loading = () => {
  return (
    <div className={styles.loaderContainer}>
      <img className={loader} src={loading} alt="Loading" />
    </div>
  )
}