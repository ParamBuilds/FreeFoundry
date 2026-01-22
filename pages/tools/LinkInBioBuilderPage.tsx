
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link2, Plus, Trash2, Image, Palette } from 'lucide-react';
import PageWrapper from '../../components/ui/PageWrapper';
import ToolHeader from '../../components/ToolHeader';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

interface BioLink {
  id: string;
  title: string;
  url: string;
}

const themes = {
  light: 'bg-gray-100 text-black',
  dark: 'bg-gray-900 text-white',
  sunset: 'bg-gradient-to-br from-yellow-400 via-red-500 to-pink-500 text-white',
  ocean: 'bg-gradient-to-br from-blue-400 to-emerald-400 text-white',
};

const LinkInBioBuilderPage: React.FC = () => {
  const [profileImg, setProfileImg] = useState<string | null>(null);
  const [name, setName] = useState('Your Name');
  const [bio, setBio] = useState('A short and sweet bio about you!');
  const [links, setLinks] = useState<BioLink[]>([{id: crypto.randomUUID(), title: 'My Awesome Link', url: 'https://example.com'}]);
  const [theme, setTheme] = useState<keyof typeof themes>('light');
  const [errors, setErrors] = useState<{ name?: string; links?: Record<string, string> }>({});


  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setProfileImg(URL.createObjectURL(e.target.files[0]));
    }
  };

  const addLink = () => {
    setLinks([...links, { id: crypto.randomUUID(), title: '', url: '' }]);
  };
  
  const removeLink = (id: string) => {
    setLinks(links.filter(link => link.id !== id));
  };
  
  const updateLink = (id: string, field: 'title' | 'url', value: string) => {
    setLinks(links.map(link => link.id === id ? {...link, [field]: value} : link));
    if (field === 'url' && errors.links?.[id]) {
      validateLinkUrl(id, value);
    }
  };
  
  const validateProfileName = () => {
    if (!name.trim()) {
      setErrors(prev => ({ ...prev, name: 'Display name cannot be empty.' }));
    } else {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.name;
        return newErrors;
      });
    }
  };

  const validateLinkUrl = (id: string, url: string) => {
    try {
      if (url) new URL(url);
      setErrors(prev => {
          const newLinkErrors = { ...prev.links };
          delete newLinkErrors[id];
          return { ...prev, links: newLinkErrors };
      });
    } catch (_) {
        setErrors(prev => ({ ...prev, links: { ...prev.links, [id]: 'Please enter a valid URL.' } }));
    }
  };

  return (
    <PageWrapper>
      <ToolHeader
        Icon={Link2}
        title="Link-in-Bio Builder"
        description="Create a beautiful, mobile-first landing page for all your important links. Perfect for social media bios."
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <h3 className="text-xl font-bold mb-4">Profile</h3>
               <div className="flex items-center gap-4">
                  <div className="relative w-24 h-24">
                    <img src={profileImg || `https://picsum.photos/100`} alt="Profile" className="w-24 h-24 rounded-full object-cover"/>
                    <label htmlFor="profile-upload" className="absolute bottom-0 right-0 p-1 bg-white dark:bg-gray-800 rounded-full cursor-pointer shadow">
                      <Image size={16}/>
                      <input id="profile-upload" type="file" className="hidden" accept="image/*" onChange={handleImageUpload}/>
                    </label>
                  </div>
                  <div className="flex-grow space-y-2">
                    <div>
                      <Input label="Display Name" value={name} onChange={e => setName(e.target.value)} onBlur={validateProfileName} />
                      {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>
                    <Input label="Bio" value={bio} onChange={e => setBio(e.target.value)} />
                  </div>
               </div>
            </Card>
             <Card>
              <h3 className="text-xl font-bold mb-4">Links</h3>
              <div className="space-y-4">
                {links.map((link) => (
                    <div key={link.id} className="grid grid-cols-[1fr,1fr,auto] gap-2 items-start">
                        <Input placeholder="Link Title" value={link.title} onChange={e => updateLink(link.id, 'title', e.target.value)} />
                        <div>
                          <Input 
                            placeholder="https://example.com" 
                            value={link.url} 
                            onChange={e => updateLink(link.id, 'url', e.target.value)}
                            onBlur={(e) => validateLinkUrl(link.id, e.target.value)}
                          />
                          {errors.links?.[link.id] && <p className="text-red-500 text-xs mt-1">{errors.links[link.id]}</p>}
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => removeLink(link.id)} className="mt-1"><Trash2 size={16}/></Button>
                    </div>
                ))}
              </div>
              <Button variant="secondary" onClick={addLink} className="mt-4"><Plus size={16} className="mr-2"/> Add Link</Button>
            </Card>
            <Card>
              <h3 className="text-xl font-bold mb-4">Appearance</h3>
              <div className="flex gap-2 items-center">
                <Palette size={16} />
                <span>Theme:</span>
                <select value={theme} onChange={e => setTheme(e.target.value as keyof typeof themes)} className="p-2 rounded-md bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600">
                    {Object.keys(themes).map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                </select>
              </div>
            </Card>
          </div>
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-4 text-center">Live Preview</h3>
            <div className="sticky top-24">
                <div className="w-full max-w-sm mx-auto h-[600px] border-[10px] border-black rounded-[40px] shadow-lg overflow-hidden">
                    <div className={`h-full w-full overflow-y-auto p-4 flex flex-col items-center text-center ${themes[theme]}`}>
                        <img src={profileImg || `https://picsum.photos/100`} alt="Profile" className="w-24 h-24 rounded-full object-cover mt-8 mb-4"/>
                        <h1 className="font-bold text-xl">{name}</h1>
                        <p className="text-sm mb-6">{bio}</p>
                        <div className="w-full space-y-4">
                            {links.map(link => (
                                <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className="block w-full p-4 rounded-lg bg-white/20 hover:bg-white/30 transition-colors duration-200 backdrop-blur-sm">
                                    {link.title}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default LinkInBioBuilderPage;
