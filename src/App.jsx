import Header from './src/components/Header.jsx';


function Footer() {
    return (
        <footer>
            <p>&copy; 2026 My App. All rights reserved.</p>
        </footer>
    );
}

function App() {
    return (
        <>
            <Header />

            <main>
                <p>Hello, World!</p>
            </main>

            <Footer />
        </>
    );
}

export default App;