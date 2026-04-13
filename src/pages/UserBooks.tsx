export default function UserBooks() {
  const [books, setBooks] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost/api-esbafim/public/index.php/books")
      .then(res => res.json())
      .then(data => setBooks(data.data));
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-black text-slate-900 uppercase italic">Catalogue Complet</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <div key={book.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all">
            <div className="aspect-[3/4] bg-slate-100 rounded-3xl mb-4 overflow-hidden">
               <img src={`http://localhost/api-esbafim/public/images/${book.image_url || 'finance.jpg'}`} className="w-full h-full object-cover" />
            </div>
            <h3 className="font-black text-slate-900 uppercase text-sm line-clamp-1">{book.title}</h3>
            <p className="text-[10px] text-slate-400 font-bold mb-4 uppercase">{book.author_name}</p>
            <Button className="w-full bg-slate-900 text-white rounded-xl h-11 text-[10px] font-black uppercase">Réserver ce livre</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
