import { getStudents } from './mock-data/data';
import Link from 'next/link';
import styles from './Home.module.css';


export default function Home() {
    const students = getStudents();

    return (
        <html lang="en">
            <body>
                <div className={styles.container}>
                    <main className={styles.main}>
                        <h2 className={styles.title}>Danh sach sinh vien</h2>
                        <table className={styles.table}>
                            <thead>
                                <tr className={styles.tr}>
                                    <th className={styles.th}>ID</th>
                                    <th className={styles.th}>Tên sinh viên</th>
                                    <th className={styles.th}>Hành động</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map((student) => (
                                    <tr key={student.id} className={styles.tr}>
                                        <td className={styles.td}>{student.id}</td>
                                        <td className={styles.td}>{student.name}</td>
                                        <td className={styles.td}>
                                            <Link href={`/student/${student.id}`} className={styles.link}>
                                                Xem chi tiết
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </main>
                </div>
            </body>
        </html>
    )
}