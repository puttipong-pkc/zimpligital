
import { Track, Playlist, Artist } from './types';

export const MOCK_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Midnight City',
    artist: 'M83',
    album: "Hurry Up, We're Dreaming",
    duration: '4:03',
    genre: 'Electronic',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUKUY81sSk_o80igjqxD1F2FOTr87X_tDMAzJHZyF-1p10X111sj-7lkW2jtQa4soqeHrZqzcgdfeVEL6l_ozkUBP45ZLDuxBp2Vdx6olEB5wCBPaJKl3-eAcHBLx4SV-QTPnYWv5n9zRia6IzNaqEU3VAyWgCa_u4DDKtNghzaW6nF4r097Ock01yUjM-FZEY-n-MrfigF2h8CCuMCxcR06YRQtStItqdOutKOv3a10YDpf91Y3aDLdo-KzQv_oYoQlBuQBAjCT0'
  },
  {
    id: '2',
    title: 'Neon Nights',
    artist: 'The Cyberpunks',
    album: 'Nightride',
    duration: '3:45',
    genre: 'Electronic',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUD5E0o7I9FIADtzFlTSFzLfZjSttNjdspZGSoZusLeXQjhHH_p_Lin92rmenoX-2VTCzkrTKJtQAHPrqyfg3rmehaSH6rQd2e2eybIq9HAlka0mQg9LS05GE-n19cyWJS6QwL_Hpl2DVyxP4RZXFNI9Phf6mj-SEBX2B6ECN9yFPKGbnl-3U2p6xYwvWfLGytUPfioy9FtM82QiD8jc7wGIEpRR7Q7J9K5NclheyAj6n9TEUFXDoYD4ZSGzXd5mvxzPERN9kzduk'
  },
  {
    id: '3',
    title: 'Tech Noir',
    artist: 'Gunship',
    album: 'Gunship',
    duration: '4:12',
    genre: 'Electronic',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2mGR4UmpThcuN_kxTBx6EFfg7yAlIyA-hiLoAuqY-s7DLdggaqDtsKUrHQGIRlLbXFDZeJSXYKWgxZBUYI_casN1Qaed-NlAoJXvLLX_jpyD0kx1GPaHeO-pazZq9q1p7S3A9cZjgpcU5nVSn6Lq48BqU9r53HtBsS8Yoxvinywn1w9LJhUNxBieLVejUBiZ8nVht7JZJ8XuIyIYToT6Gk-E-lCV-717bohRSWKgExReikDQP0zx0fgWzcXegxaVy9UJJJ01Bnuo'
  },
  {
    id: '4',
    title: 'Nightcall',
    artist: 'Kavinsky',
    album: 'OutRun',
    duration: '4:18',
    genre: 'Electronic',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPg4FoRiWVjVTvkESP1uYmuBgYtrjeL_dOUf1DtoB_EJ98QjsZF_NyPxVVN3A8iTfr3Kchr9RXAf0Y813KPGCIRgUTQnuGmTBdvkCzvO7-oL3F-6z7x__2dQ29dAz0Eip7cfoslIy4529FWtQfKlH0hRTdyuRxgzs_VtSARHu4m1PDffSZSU4fp_Ckw9meuEN2fxxa2gYhm0Dp8LOEMU0_xLWCka2ncf6jif5qpKmwT9rFlcRtm7V2XuBxCROafiQePn9aAOgTgi0'
  },
  {
    id: '5',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    duration: '3:20',
    genre: 'Pop',
    coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    id: '6',
    title: 'Days of Thunder',
    artist: 'The Midnight',
    album: 'Days of Thunder',
    duration: '5:24',
    genre: 'Electronic',
    coverUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    id: '7',
    title: 'Resonance',
    artist: 'HOME',
    album: 'Odyssey',
    duration: '3:32',
    genre: 'Electronic',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    id: '8',
    title: 'Running in the Night',
    artist: 'FM-84',
    album: 'Atlas',
    duration: '4:30',
    genre: 'Electronic',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    id: '9',
    title: 'After Dark',
    artist: 'Mr.Kitty',
    album: 'Time',
    duration: '4:17',
    genre: 'Electronic',
    coverUrl: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    id: '10',
    title: 'Starboy',
    artist: 'The Weeknd',
    album: 'Starboy',
    duration: '3:50',
    genre: 'Pop',
    coverUrl: 'https://images.unsplash.com/photo-1619983081563-430f63602796?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    id: '11',
    title: 'Genesis',
    artist: 'Grimes',
    album: 'Visions',
    duration: '4:15',
    genre: 'Pop',
    coverUrl: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    id: '12',
    title: 'Night Drive',
    artist: 'Part Time',
    album: 'PDA',
    duration: '3:38',
    genre: 'Indie',
    coverUrl: 'https://images.unsplash.com/photo-1514525253344-f814d871d6d5?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    id: '13',
    title: 'Lost Kitten',
    artist: 'Metric',
    album: 'Synthetica',
    duration: '3:16',
    genre: 'Indie',
    coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    id: '14',
    title: 'The Perfect Girl',
    artist: 'Mareux',
    album: 'The Perfect Girl',
    duration: '3:30',
    genre: 'Indie',
    coverUrl: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?auto=format&fit=crop&q=80&w=300&h=300'
  }
];

export const MOCK_PLAYLISTS: Playlist[] = [
  {
    id: 'p1',
    name: 'Cyberpunk Hits',
    description: 'The definitive collection of neon-soaked anthems.',
    creator: 'Alex',
    updatedAt: 'Updated yesterday',
    duration: '2h 14m',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA28vhN61dSDkQpVSOelvRobIO-zr83YYB5fG1Qwnvl5N1KqOZFvaSjm_9hpxgtDjEHnW-CzDf1Mfv6z0h1IWwo_eejpcdgoCKxU-d2qwP6df6oCj12bIME2Kkp12UNqH2VSDr5l7y2DuZKqKImWyLhDzRH1YG2PusqNhNc8n_A9bM1N85DpA-9i1yuwQ3qpPjmDUN5I-LkH3d87ycdXfG995RA8X-nuRL5IZsSUxyJD_xvJ9AaM8F-5QqBp880C125RYtuQixsG3k',
    tracks: MOCK_TRACKS.slice(0, 4)
  }
];

export const MOCK_ARTISTS: Artist[] = [
  { id: 'a1', name: 'M83', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFUNFcFZPqOO293YhdXZ3yUVMw2xklqnA4uEswx8ng5YWr11WntL4hz3DrJh9DlzNZH5Q-CiRc6x5EXdatQ-6aRqcSTmhrNS3-rxcpvWMREMUdNDCiQn1NkCQcni21AcjXvXu9nfWLfPn2eBaevWg6H_C1ocgyqpHiJGLYj27JI5Gf4fVKMDcTsTDmSL2shSmmR03Hk33JKY5Eiv9IwFXSilKTlUfcO9_nnBBzGixUcE5_vIz7fK4vTv1wZ9vcpfjdIPCQhNxEDvM' },
  { id: 'a2', name: 'The Weeknd', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYv1emcOLtBsNqaqhGliAUsPqVRqEbvgvbVEoU-KkCaGZBrpvjPBnEPz35lTJG5cqBSLPHEoUuDZRdoh6HA210OATNB5F---luAay6joodsVel6Xk_KwSMjDgL4DUAoEdgOxKIVKYQVv113GuWJ-Ark2Av18704MmTeFo3rOehtLpR5f4XQSv2F9cNuI5cyDMd351SOqKb35xKDV3ayyd0USWXrUMKp6FYq4vb32oTR7NgaeBqyTJMPweGxGoKBqhoGmzROhQ1EIc' },
  { id: 'a3', name: 'Midnight Kids', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7T1th_ifZb9ne-3y_CpNxaBQ-i6sDzDOvRJ8o-_Ia2tfQrpGH1Vys5UQR7D6F7upaf-Ql37s6VWjvgnr5cRp1fi3iDPmLs04SyE6breW29BzwQd0hFmfAaNFPY7HoCMinlYN3h76EigwHAyq5yezc5S9nDbo1zTlC8izGv_iftAc3AAUv8EL9nxNbuJrEK0GQyHLxCtvLQ1VR7HIxIeX3a-yT9LI-iqtnF7iFBcP9Cy5TAKKvwlyg6TD35mwj0oTRMBoMwycb0Zc' },
  { id: 'a4', name: 'Kavinsky', imageUrl: 'https://images.unsplash.com/photo-1496293455970-f8581aae0e3c?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'a5', name: 'Daft Punk', imageUrl: 'https://images.unsplash.com/photo-1511735111819-9a3f7709049c?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'a6', name: 'Gunship', imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'a7', name: 'Grimes', imageUrl: 'https://images.unsplash.com/photo-1526218626217-dc65a29bb444?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'a8', name: 'The Midnight', imageUrl: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'a9', name: 'FM-84', imageUrl: 'https://images.unsplash.com/photo-1514525253344-f814d871d6d5?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'a10', name: 'Lorn', imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'a11', name: 'Metric', imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'a12', name: 'HOME', imageUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'a13', name: 'Mareux', imageUrl: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?auto=format&fit=crop&q=80&w=300&h=300' }
];

export const SEARCH_CATEGORIES = [
  { id: 'pop', name: 'Pop', color: 'bg-pink-600', gradient: 'from-pink-500 to-rose-700' },
  { id: 'hip-hop', name: 'Hip-Hop', color: 'bg-orange-600', gradient: 'from-orange-500 to-amber-700' },
  { id: 'rock', name: 'Rock', color: 'bg-red-700', gradient: 'from-red-600 to-orange-800' },
  { id: 'electronic', name: 'Electronic', color: 'bg-blue-600', gradient: 'from-blue-500 to-indigo-700' },
  { id: 'indie', name: 'Indie', color: 'bg-emerald-600', gradient: 'from-emerald-500 to-teal-700' },
  { id: 'chill', name: 'Chill', color: 'bg-indigo-600', gradient: 'from-indigo-500 to-purple-700' },
  { id: 'dance', name: 'Dance', color: 'bg-purple-600', gradient: 'from-purple-500 to-fuchsia-700' },
  { id: 'workout', name: 'Workout', color: 'bg-lime-600', gradient: 'from-lime-500 to-green-700' },
];
