import React, { useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

// 1. TIPTAP OPEN-SOURCE RICH TEXT EDITOR
function TipTapEditor() {
  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p>Your mail has been acknowledged.</p>',
  });

  if (!editor) {
    return null;
  }

  const baseBtnStyle = {
    padding: '4px 10px',
    border: '1px solid #ccc',
    borderRadius: '3px',
    cursor: 'pointer',
    fontSize: '13px',
  };

  const activeBtnStyle = { ...baseBtnStyle, background: '#bdbdbd', fontWeight: 'bold' };
  const inactiveBtnStyle = { ...baseBtnStyle, background: '#fff', fontWeight: 'normal' };

  return (
    <div style={{ border: '1px solid #ccc', borderRadius: '4px', marginTop: '10px', background: '#fff' }}>
      {/* Dynamic Toolbar */}
      <div style={{ background: '#f8f9fa', padding: '6px 10px', borderBottom: '1px solid #ddd', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          style={editor.isActive('bold') ? activeBtnStyle : inactiveBtnStyle}
        >
          <b>B</b>
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          style={editor.isActive('italic') ? activeBtnStyle : inactiveBtnStyle}
        >
          <i>I</i>
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          style={editor.isActive('strike') ? activeBtnStyle : inactiveBtnStyle}
        >
          <s>S</s>
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          style={editor.isActive('bulletList') ? activeBtnStyle : inactiveBtnStyle}
        >
          • List
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          style={editor.isActive('heading', { level: 3 }) ? activeBtnStyle : inactiveBtnStyle}
        >
          H3
        </button>
      </div>

      {/* Editable Content Area */}
      <div style={{ padding: '12px', minHeight: '120px', outline: 'none' }}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}

// 2. MAIN APPLICATION COMPONENT
export default function App() {
  const [activeTab, setActiveTab] = useState('chat');
  const [chatFilter, setChatFilter] = useState('mychats');
  const [availabilityFilter, setAvailabilityFilter] = useState('available');

  return (
    <div style={{ fontFamily: 'Segoe UI, Arial, sans-serif', height: '100vh', display: 'flex', flexDirection: 'column', margin: 0, overflowX: 'hidden', boxSizing: 'border-box', minWidth: 0 }}>
      {/* TOP HEADER */}
      <header style={{ background: '#fff', color: '#333', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ccc', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
          <img
            src="https://cdn.enterice.com/media/wp-content/uploads/2021/01/ICE-Logo190x90.png"
            alt="ICE logo"
            style={{ width: '90px', height: '42px', objectFit: 'contain' }}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0' }}>
          <button
            onClick={() => setActiveTab('chat')}
            style={{ ...headerTabBtnStyle, background: activeTab === 'chat' ? '#1d70b8' : 'transparent', color: activeTab === 'chat' ? '#fff' : '#333' }}
          >
            💬 Chat
          </button>
          <button
            onClick={() => setActiveTab('email')}
            style={{ ...headerTabBtnStyle, background: activeTab === 'email' ? '#1d70b8' : 'transparent', color: activeTab === 'email' ? '#fff' : '#333' }}
          >
            ✉️ Email
          </button>
          <button
            style={{ ...headerTabBtnStyle, background: 'transparent', color: '#333' }}
          >
            👤 mani 
          </button>
        </div>
      </header>

      {/* FILTER BAR */}
      <div style={{ width: '100%', maxWidth: '100%', boxSizing: 'border-box', background: '#1d70b8', padding: '12px 20px', display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'flex-start', overflow: 'hidden', minWidth: 0, flexShrink: 0, flexWrap: 'nowrap' }}>
        {activeTab === 'email' ? (
          <>
            <button
              aria-label="menu"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '4px', padding: '6px', border: 'none', background: 'transparent', cursor: 'pointer' }}
            >
              <span style={{ display: 'block', width: '20px', height: '2px', background: '#fff' }} />
              <span style={{ display: 'block', width: '20px', height: '2px', background: '#fff' }} />
              <span style={{ display: 'block', width: '20px', height: '2px', background: '#fff' }} />
            </button>

            <select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '4px', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', color: '#ffffff', background: 'transparent', maxWidth: '100%', boxSizing: 'border-box' }}
            >
              <option value="available" style={{ color: '#000000', background: '#e6e6e6' }}>Available</option>
              <option value="notavailable" style={{ color: '#000000', background: '#e6e6e6' }}>Not Available</option>
            </select>
          </>
        ) : (
          <>
            <select
              value={chatFilter}
              onChange={(e) => setChatFilter(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '4px', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', color: '#ffffff', background: 'transparent', maxWidth: '100%', boxSizing: 'border-box'}}
            >
              <option value="mychats" style={{ color: '#000000', background: '#e6e6e6' }}>My Chats</option>
              <option value="allchats" style={{ color: '#000000', background: '#e6e6e6' }}>All Chats</option>
            </select>

            <select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '4px', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', color: '#ffffff', background: 'transparent', maxWidth: '100%', boxSizing: 'border-box' }}
            >
              <option value="available" style={{ color: '#000000', background: '#e6e6e6' }}>Available</option>
              <option value="notavailable" style={{ color: '#000000', background: '#e6e6e6' }}>Not Available</option>
            </select>
          </>
        )}
      </div>

      {/* MAIN CONTENT AREA */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {activeTab === 'chat' ? <ChatView /> : <EmailView />}
      </div>
    </div>
  );
}

const headerTabBtnStyle = {
  color: '#fff',
  border: 'none',
  padding: '8px 18px',
  cursor: 'pointer',
  borderRadius: '4px',
  fontWeight: 'bold',
  marginLeft: '8px',
  fontSize: '14px',
};

// 3. EMAIL VIEW (WITH TIPTAP EDITOR)
function EmailView() {
  return (
    <div style={{ display: 'flex', width: '100%', height: '100%' }}>
      {/* Left Inbox List */}
      <div style={{ width: '30%', background: '#fff', borderRight: '1px solid #ccc', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '12px', background: '#f8f9fa', borderBottom: '1px solid #ddd', fontWeight: 'bold' }}>
          Inbox (3)
        </div>
        <div style={{ padding: '12px', borderBottom: '1px solid #eee', background: '#e3f2fd', borderLeft: '4px solid #1d70b8', cursor: 'pointer' }}>
          <strong>#21694</strong> - <span style={{ color: '#1d70b8' }}>robin.seana01@gmail.com</span>
          <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>Offline survey (Ticket# 21694)</div>
        </div>
        <div style={{ padding: '12px', borderBottom: '1px solid #eee', cursor: 'pointer' }}>
          <strong>#21693</strong> - <span style={{ color: '#1d70b8' }}>robin.seana01@gmail.com</span>
          <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>The best employee</div>
        </div>
        <div style={{ padding: '12px', borderBottom: '1px solid #eee', cursor: 'pointer' }}>
          <strong>#21691</strong> - <span style={{ color: '#1d70b8' }}>robin.seana01@gmail.com</span>
          <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>Reports Issues</div>
        </div>
      </div>

      {/* Right Mail Detail & Editor Panel */}
      <div style={{ flex: 1, padding: '24px', background: '#fff', overflowY: 'auto' }}>
        <div style={{ borderBottom: '1px solid #ccc', paddingBottom: '12px', marginBottom: '16px' }}>
          <h3 style={{ margin: '0 0 6px 0', color: '#333' }}>#21694 Offline survey (Ticket# 21694)</h3>
          <span style={{ fontSize: '13px', color: '#28a745', fontWeight: 'bold' }}>Status: InProgress</span>
        </div>

        <div>
          <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>To:</label>
          <input
            type="text"
            value="robin.seana01@gmail.com"
            readOnly
            style={{ width: '100%', padding: '8px', marginBottom: '16px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }}
          />

          <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block' }}>
            Reply Message:
          </label>
          <TipTapEditor />

          <button style={{ marginTop: '16px', background: '#1d70b8', color: '#fff', border: 'none', padding: '10px 28px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

// 4. CHAT VIEW
function ChatView() {
  return (
    <div style={{ display: 'flex', width: '100%', height: '100%' }}>
      {/* Left Active Chats List */}
      <div style={{ width: '25%', background: '#fff', borderRight: '1px solid #ccc' }}>
        <div style={{ background: '#2681d1', color: '#fff', padding: '12px', fontWeight: 'bold' }}>My Chats - Available</div>
        <div style={{ padding: '12px', background: '#e1f5fe', borderBottom: '1px solid #b3e5fc' }}>
          <div><b>Operator:</b> mani</div>
          <div><b>Visitor:</b> Visitor5908</div>
          <small style={{ color: '#555' }}>Wait Time: 00:00:06</small>
        </div>
      </div>

      {/* Middle Chat Feed */}
      <div style={{ flex: 1, background: '#fff', padding: '20px', borderRight: '1px solid #ccc', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ color: '#007bff', marginBottom: '10px' }}>[07:53:50] <b>mani:</b> Hello, how may I help you today?</div>
          <div style={{ color: '#333', marginBottom: '10px' }}>[07:57:34] <b>Visitor5908:</b> Please help me with my account details</div>
          <div style={{ color: '#007bff', marginBottom: '10px' }}>[07:58:01] <b>mani:</b> Please hold on for a moment</div>
          <div style={{ color: '#333', marginBottom: '10px' }}>[07:58:28] <b>Visitor5908:</b> sure</div>
        </div>
        <input
          type="text"
          placeholder="Type message here..."
          style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', width: '100%', boxSizing: 'border-box' }}
        />
      </div>

      {/* Right Prechat Information Panel */}
      <div style={{ width: '25%', background: '#f8f9fa', padding: '16px' }}>
        <h4 style={{ marginTop: 0, borderBottom: '1px solid #ccc', paddingBottom: '8px', color: '#333' }}>Prechat Survey Information</h4>
        <p style={{ margin: '8px 0', fontSize: '13px' }}><b>Chat ID:</b> 43200</p>
        <p style={{ margin: '8px 0', fontSize: '13px' }}><b>City:</b> Bangalore</p>
        <p style={{ margin: '8px 0', fontSize: '13px' }}><b>Country:</b> India (IN)</p>
        <p style={{ margin: '8px 0', fontSize: '13px' }}><b>Browser:</b> Chrome-81</p>
        <p style={{ margin: '8px 0', fontSize: '13px' }}><b>OS:</b> Windows-8.1</p>
        <p style={{ margin: '8px 0', fontSize: '13px' }}><b>Customer IP:</b> 27.61.240.254</p>
      </div>
    </div>
  );
}