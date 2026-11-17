import styles from './Header.module.css'
type Props = {}

export default function Header({ }: Props) {
    return (
        <div className={styles.container}>
            <h1>Test Heading</h1>
            <div className={styles.img}>
                <img src="https://pfpstack.com/wp-content/uploads/2026/03/Rapunzel-Memme-300x296.jpg" alt="" />
            </div>
        </div >
    )
}