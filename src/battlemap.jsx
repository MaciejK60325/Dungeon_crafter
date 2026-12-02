import React, { useState, useEffect, useRef } from 'react';
import './Battlemap.css';

<<<<<<< HEAD
export default function Battlemap({ roomId, role, roomName, username, onLeave }) {
=======
export default function Battlemap({userId, roomId, role, roomName, username, roomCode, onLeave }) {
    const API_URL = "http://127.0.0.1:8000";
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
    const GRID_SIZE = 60;

    const [tokensOnMap, setTokensOnMap] = useState([]);
    const [activeToolboxTab, setActiveToolboxTab] = useState('characters');
    const [draggedAsset, setDraggedAsset] = useState(null);
    const [draggedTokenId, setDraggedTokenId] = useState(null);
<<<<<<< HEAD
    const [selectedTokenIds, setSelectedTokenIds] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    const [activeHeaderTab, setActiveHeaderTab] = useState('queue');
=======
    const [selectedTokenIds, setSelectedTokenIds] = useState([]); 
    const [searchQuery, setSearchQuery] = useState('');

    const [isPlayersMenuOpen, setIsPlayersMenuOpen] = useState(false);
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
    const [isCodeVisible, setIsCodeVisible] = useState(false);
    const [playersList, setPlayersList] = useState([]);
    const [playerToKick, setPlayerToKick] = useState(null);
    const [copyNotification, setCopyNotification] = useState(false);
<<<<<<< HEAD
=======
    const [gameMaster, setGameMaster] = useState({})
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025

    const [isManagerOpen, setIsManagerOpen] = useState(false);
    const [managerTab, setManagerTab] = useState('all');
    const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
    const [managerSearch, setManagerSearch] = useState('');

    const [zoom, setZoom] = useState(1);
    const canvasRef = useRef(null);

    const [isSelecting, setIsSelecting] = useState(false);
    const [selectionStart, setSelectionStart] = useState({ x: 0, y: 0 });
    const [selectionBox, setSelectionBox] = useState(null);

<<<<<<< HEAD
    const [diceHistory, setDiceHistory] = useState([]);

    const [activeTurnId, setActiveTurnId] = useState(null);
    const [combatLog, setCombatLog] = useState([]);
    const [turnOrderIds, setTurnOrderIds] = useState([]);

    const [pings, setPings] = useState([]);
    const [activeTool, setActiveTool] = useState('select');
    const [revealedCells, setRevealedCells] = useState(new Set());

    const [customAssets, setCustomAssets] = useState([
        { id: 'c1', name: 'Human Warrior', icon: '🧑', kind: 'human', category: 'characters', isFavorite: true, hp: 20, maxHp: 20, ac: 15, atkBonus: 5, dmgDice: 8 },
        { id: 'c2', name: 'Human Mage', icon: '🧙', kind: 'human', category: 'characters', isFavorite: false, hp: 14, maxHp: 14, ac: 12, atkBonus: 4, dmgDice: 6 },
        { id: 'e1', name: 'Goblin', icon: '👺', kind: 'monster', category: 'enemies', isFavorite: true, hp: 10, maxHp: 10, ac: 13, atkBonus: 3, dmgDice: 6 },
        { id: 'e2', name: 'Orc', icon: '👹', kind: 'monster', category: 'enemies', isFavorite: true, hp: 18, maxHp: 18, ac: 14, atkBonus: 5, dmgDice: 8 },
        { id: 'e3', name: 'Skeleton', icon: '💀', kind: 'monster', category: 'enemies', isFavorite: false, hp: 12, maxHp: 12, ac: 13, atkBonus: 4, dmgDice: 6 },
        { id: 'o1', name: 'Wall / Obstacle', icon: '🧱', kind: 'obstacle', category: 'attachments', isFavorite: true, hp: 50, maxHp: 50, ac: 10, atkBonus: 0, dmgDice: 0 },
        { id: 'o2', name: 'Crate / Barrel', icon: '📦', kind: 'obstacle', category: 'attachments', isFavorite: false, hp: 15, maxHp: 15, ac: 10, atkBonus: 0, dmgDice: 0 },
        { id: 'm1', name: 'Dungeon', icon: '🗺️', kind: 'map', category: 'maps', isFavorite: false, hp: 0, maxHp: 0, ac: 0, atkBonus: 0, dmgDice: 0 },
    ]);

    useEffect(() => {
        setPlayersList([
            { id: 'p1', name: username || 'Player 1', role: role || 'GM', active: true, isOwner: true },
            { id: 'p2', name: 'Player 2', role: 'Player', active: true, isOwner: false },
            { id: 'p3', name: 'Player 3', role: 'Player', active: false, isOwner: false }
        ]);
    }, [username, role]);

    const toggleHeaderTab = (tabName) => {
        setActiveHeaderTab(prev => (prev === tabName ? null : tabName));
    };

    const pushLog = (text) => {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        setCombatLog(prev => [{ id: Date.now() + Math.random(), time, text }, ...prev]);
    };

    const getDefaultSpawnCoords = () => {
        const count = tokensOnMap.length;
        const col = 7 + (count % 5);
        const row = 3 + Math.floor(count / 5) % 4;
        return {
            x: col * GRID_SIZE,
            y: row * GRID_SIZE
        };
    };

    // Combines living combatants on the map with active room players
    const getTurnQueueEntries = () => {
        const activePlayers = playersList.filter(p => p.active);
        const combatants = tokensOnMap.filter(t => t.kind !== 'obstacle' && t.kind !== 'map' && !t.isDead);

        const tokenEntries = combatants.map((t, idx) => {
            const assignedPlayer = t.ownerName
                || (t.kind === 'monster'
                    ? 'GM (Enemy)'
                    : activePlayers.length > 0
                        ? activePlayers[idx % activePlayers.length].name
                        : (username || 'Player'));
            return {
                turnId: `token:${t.id}`,
                tokenId: t.id,
                name: t.name,
                owner: assignedPlayer,
                icon: t.isDowned ? '😵' : (t.icon || '🧑'),
                hp: t.hp ?? 0,
                maxHp: t.maxHp ?? 10
            };
        });

        const coveredOwners = new Set(tokenEntries.map(e => e.owner));
        const standalonePlayerEntries = activePlayers
            .filter(p => !coveredOwners.has(p.name))
            .map(p => ({
                turnId: `player:${p.id}`,
                tokenId: null,
                name: p.name,
                owner: p.role,
                icon: p.role === 'GM' ? '👑' : '🎲',
                hp: null,
                maxHp: null
            }));

        const allEntries = [...tokenEntries, ...standalonePlayerEntries];

        return allEntries.sort((a, b) => {
            const idxA = turnOrderIds.indexOf(a.turnId);
            const idxB = turnOrderIds.indexOf(b.turnId);
            if (idxA === -1 && idxB === -1) return 0;
            if (idxA === -1) return 1;
            if (idxB === -1) return -1;
            return idxA - idxB;
        });
    };

    const turnEntries = getTurnQueueEntries();

    const moveTurnEntry = (index, direction) => {
        const currentIds = turnEntries.map(e => e.turnId);
        const targetIndex = index + direction;
        if (targetIndex < 0 || targetIndex >= currentIds.length) return;
        const updated = [...currentIds];
        [updated[index], updated[targetIndex]] = [updated[targetIndex], updated[index]];
        setTurnOrderIds(updated);
    };

    useEffect(() => {
        if (turnEntries.length === 0) {
            setActiveTurnId(null);
            return;
        }
        const exists = turnEntries.some(item => item.turnId === activeTurnId);
        if (!exists) {
            setActiveTurnId(turnEntries[0].turnId);
        }
    }, [tokensOnMap, playersList, turnOrderIds, activeTurnId]);

    const applyHpChange = (tokenId, delta, sourceLabel = '') => {
        setTokensOnMap(prev => prev.map(t => {
            if (t.id !== tokenId) return t;
            const maxHp = t.maxHp ?? Math.max(t.hp ?? 10, 1);
            const currentHp = t.hp ?? maxHp;
            const nextHp = Math.max(0, Math.min(maxHp, currentHp + delta));

            if (delta < 0 && nextHp === 0) {
                if (t.kind === 'monster') {
                    pushLog(`💀 ${t.name} took ${Math.abs(delta)} dmg and DIED!`);
                    return { ...t, hp: 0, isDead: true, isDowned: false };
                }
                pushLog(`😵 ${t.name} took ${Math.abs(delta)} dmg and is DOWNED (0 HP)!`);
                return { ...t, hp: 0, isDowned: true, isDead: false };
            }

            if (delta > 0 && currentHp === 0 && nextHp > 0) {
                pushLog(`✨ ${t.name} recovers ${nextHp} HP and returns to the fight!`);
                return { ...t, hp: nextHp, isDead: false, isDowned: false };
            }

            if (delta < 0) {
                pushLog(`💥 ${t.name} takes ${Math.abs(delta)} dmg (${nextHp}/${maxHp} HP)${sourceLabel ? ` [${sourceLabel}]` : ''}`);
            } else if (delta > 0) {
                pushLog(`💚 ${t.name} heals ${delta} HP (${nextHp}/${maxHp} HP)`);
            }

            return { ...t, hp: nextHp, isDowned: nextHp === 0 && t.kind !== 'monster' };
        }));
    };

    const handleReviveOrKill = (tokenId, actionType, e) => {
        if (e) e.stopPropagation();
        setTokensOnMap(prev => prev.map(t => {
            if (t.id !== tokenId) return t;
            if (actionType === 'revive') {
                const revivedHp = Math.max(1, Math.floor((t.maxHp || 10) / 2));
                pushLog(`✨ Revived ${t.name} (${revivedHp}/${t.maxHp || 10} HP)`);
                return { ...t, hp: revivedHp, isDead: false, isDowned: false };
            }
            if (actionType === 'kill') {
                pushLog(`💀 ${t.name} was killed!`);
                return { ...t, hp: 0, isDead: true, isDowned: false };
            }
            return t;
        }));
    };

    const handleCanvasMouseDown = (e) => {
        e.preventDefault();
=======
    // --- Kostka ---
    const [diceHistory, setDiceHistory] = useState([])
    const [isDiceMenuOpen, setIsDiceMenuOpen] = useState(false);


    // --- NARZĘDZIA, PINGI I MGŁA WOJNY ---
    const [pings, setPings] = useState([]); 
    const [activeTool, setActiveTool] = useState('select'); // 'select' | 'fog' | 'ping'
    const [revealedCells, setRevealedCells] = useState(new Set()); // zestaw odkrytych kafelków "x,y"

    const [customAssets, setCustomAssets] = useState([
        { id: 'a1', name: 'Warrior', url: 'https://via.placeholder.com/150', category: 'characters', isFavorite: true },
        { id: 'a2', name: 'Mage', url: 'https://via.placeholder.com/150', category: 'characters', isFavorite: false },
        { id: 'a3', name: 'Fireball', url: 'https://via.placeholder.com/150', category: 'attachments', isFavorite: true },
        { id: 'a4', name: 'Dungeon Floor', url: 'https://via.placeholder.com/150', category: 'maps', isFavorite: false },
    ]);

    useEffect(() => {
        getGameMaster();

        handleRefreshPlayerList()
    }, [username, role]);

    const getGameMaster = async ()=>
    {
        try
        {
            const res = await fetch(`${API_URL}/roomPlayers/gm/?roomID=${roomId}`, {
                method: "GET"
            });
            const data = await res.json()

            console.log(data);

            const gmName = (role=="GM")?`${data.name} (ty)`:data.name;
            setGameMaster({id: data.id, name: gmName, role: 'GM', active: true, isOwner: true})
        }
        catch(err)
        {
            console.error(err)
        }
    }

    const handleRefreshPlayerList = async (e) => {
        try{
            setPlayersList([gameMaster]);

            console.log(roomId)
            const res = await fetch(`${API_URL}/roomPlayers/?roomID=${roomId}`, {
                method: "GET"
            });
            const data = await res.json()
            
            for(const player in data)
            {
                const playerName = (data[player].id == userId)?  data[player].name+" (ty)" : data[player].name;
                const player_d = {id: data[player].id, name:  playerName, isOwner: false};
                setPlayersList(prev=>[...prev, player_d])
            }

            console.log(data)
        }
        catch(err)
        {
            console.error(err)
        }

    }
    const handleOpenPlayerManu = async () =>{
        handleRefreshPlayerList()
        setIsPlayersMenuOpen(!isPlayersMenuOpen)
    }

    const handleCanvasMouseDown = (e) => {
        e.preventDefault(); 
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
        if (e.target !== canvasRef.current && activeTool === 'select') return;

        const rect = canvasRef.current.getBoundingClientRect();
        const startX = (e.clientX - rect.left) / zoom;
        const startY = (e.clientY - rect.top) / zoom;

<<<<<<< HEAD
        if (activeTool === 'ping') {
            const newPing = { id: Date.now(), x: startX, y: startY };
            setPings([newPing]);
            setTimeout(() => {
                setPings([]);
            }, 1000);
=======
        // OBSŁUGA PINGU (Tylko pojedynczy ping zamiast duplikacji)
        if (activeTool === 'ping') {
            const newPing = { id: Date.now(), x: startX, y: startY };
            setPings([newPing]); // Używamy tablicy z jednym elementem, żeby uniknąć nałożenia
            setTimeout(() => {
                setPings([]);
            }, 1000); // Trwa równe 1 sekundę zgodnie z animacją CSS
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
            return;
        }

        setIsSelecting(true);
        setSelectionStart({ x: startX, y: startY });
        setSelectionBox({ x: startX, y: startY, width: 0, height: 0 });
<<<<<<< HEAD

=======
        
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
        if (activeTool === 'select') {
            setSelectedTokenIds([]);
        }
    };

    const handleCanvasMouseMove = (e) => {
        if (!isSelecting) return;
        const rect = canvasRef.current.getBoundingClientRect();
        const currentX = (e.clientX - rect.left) / zoom;
        const currentY = (e.clientY - rect.top) / zoom;

        setSelectionBox({
            x: Math.min(selectionStart.x, currentX),
            y: Math.min(selectionStart.y, currentY),
            width: Math.abs(currentX - selectionStart.x),
            height: Math.abs(currentY - selectionStart.y)
        });
    };

    const handleCanvasMouseUp = () => {
        if (isSelecting && selectionBox) {
<<<<<<< HEAD
=======
            // 1. ZAZNACZANIE TOKENÓW
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
            if (activeTool === 'select') {
                const newSelection = tokensOnMap.filter(t => {
                    const tokenRight = t.x + (GRID_SIZE * (t.size || 1));
                    const tokenBottom = t.y + (GRID_SIZE * (t.size || 1));
                    return (
                        t.x < selectionBox.x + selectionBox.width &&
                        tokenRight > selectionBox.x &&
                        t.y < selectionBox.y + selectionBox.height &&
                        tokenBottom > selectionBox.y
                    );
                }).map(t => t.id);
                setSelectedTokenIds(newSelection);
            }

<<<<<<< HEAD
=======
            // 2. OBSZAROWA MGŁA WOJNY
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
            if (activeTool === 'fog' && role === 'GM') {
                const startCellX = Math.floor(selectionBox.x / GRID_SIZE);
                const startCellY = Math.floor(selectionBox.y / GRID_SIZE);
                const endCellX = Math.floor((selectionBox.x + selectionBox.width) / GRID_SIZE);
                const endCellY = Math.floor((selectionBox.y + selectionBox.height) / GRID_SIZE);

                setRevealedCells(prev => {
                    const newSet = new Set(prev);
                    let allRevealed = true;
                    for (let x = startCellX; x <= endCellX; x++) {
                        for (let y = startCellY; y <= endCellY; y++) {
                            if (!newSet.has(`${x},${y}`)) {
                                allRevealed = false;
                                break;
                            }
                        }
                    }

                    for (let x = startCellX; x <= endCellX; x++) {
                        for (let y = startCellY; y <= endCellY; y++) {
                            const key = `${x},${y}`;
                            if (allRevealed) {
                                newSet.delete(key);
                            } else {
                                newSet.add(key);
                            }
                        }
                    }
                    return newSet;
                });
            }
        }
        setIsSelecting(false);
        setSelectionBox(null);
    };

    const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.1, 3));
    const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.1, 0.2));

    const handleWheelZoom = (e) => {
        if (e.ctrlKey) {
            e.preventDefault();
            setZoom(prev => {
                const newZoom = e.deltaY > 0 ? prev - 0.05 : prev + 0.05;
                return Math.min(Math.max(newZoom, 0.2), 3);
            });
        }
    };

<<<<<<< HEAD
    const spawnAssetAt = (asset, snapX, snapY) => {
        const activePlayers = playersList.filter(p => p.active);
        const existingHumanCount = tokensOnMap.filter(t => t.kind === 'human').length;
        const ownerName = asset.kind === 'monster'
            ? 'GM (Enemy)'
            : activePlayers.length > 0
                ? activePlayers[existingHumanCount % activePlayers.length].name
                : (username || 'Player');

        const maxHp = asset.maxHp ?? asset.hp ?? 10;
        const newToken = {
            ...asset,
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            x: snapX,
            y: snapY,
            size: 1,
            hp: maxHp,
            maxHp,
            ac: asset.ac ?? 12,
            atkBonus: asset.atkBonus ?? 3,
            dmgDice: asset.dmgDice ?? 6,
            isDead: false,
            isDowned: false,
            ownerName,
            isLocked: asset.kind === 'obstacle'
        };
        setTokensOnMap(prev => [...prev, newToken]);
        if (asset.kind !== 'obstacle' && asset.kind !== 'map') {
            setSelectedTokenIds([newToken.id]);
            pushLog(`Spawned ${newToken.name} [HP: ${maxHp}/${maxHp}, AC: ${newToken.ac}, Owner: ${ownerName}]`);
        } else {
            pushLog(`Placed ${newToken.name}`);
        }
    };

    const handleSpawnAssetClick = (asset) => {
        const coords = getDefaultSpawnCoords();
        spawnAssetAt(asset, coords.x, coords.y);
    };

    const handleSpawnFromManager = (asset, e) => {
        if (e) e.stopPropagation();
        const coords = getDefaultSpawnCoords();
        spawnAssetAt(asset, coords.x, coords.y);
        setIsManagerOpen(false);
    };

    const handleSendAssetToToolbox = (asset, e) => {
        if (e) e.stopPropagation();
        const targetTab = ['maps', 'attachments', 'characters', 'enemies'].includes(asset.category)
            ? asset.category
            : 'characters';
        setActiveToolboxTab(targetTab);
        setIsManagerOpen(false);
    };

=======
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
    const handleGridDrop = (e) => {
        e.preventDefault();
        const rect = canvasRef.current.getBoundingClientRect();
        const dropX = (e.clientX - rect.left) / zoom;
        const dropY = (e.clientY - rect.top) / zoom;
<<<<<<< HEAD
        const snapX = Math.max(0, Math.floor(dropX / GRID_SIZE) * GRID_SIZE);
        const snapY = Math.max(0, Math.floor(dropY / GRID_SIZE) * GRID_SIZE);
=======
        const snapX = Math.floor(dropX / GRID_SIZE) * GRID_SIZE;
        const snapY = Math.floor(dropY / GRID_SIZE) * GRID_SIZE;
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025

        if (draggedTokenId) {
            const draggedToken = tokensOnMap.find(t => t.id === draggedTokenId);
            if (draggedToken) {
                const deltaX = snapX - draggedToken.x;
                const deltaY = snapY - draggedToken.y;

                if (selectedTokenIds.includes(draggedTokenId)) {
                    setTokensOnMap(prev => prev.map(t =>
<<<<<<< HEAD
                        selectedTokenIds.includes(t.id) ? { ...t, x: Math.max(0, t.x + deltaX), y: Math.max(0, t.y + deltaY) } : t
=======
                        selectedTokenIds.includes(t.id) ? { ...t, x: t.x + deltaX, y: t.y + deltaY } : t
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                    ));
                } else {
                    setTokensOnMap(prev => prev.map(t =>
                        t.id === draggedTokenId ? { ...t, x: snapX, y: snapY } : t
                    ));
                }
            }
            setDraggedTokenId(null);
        } else if (draggedAsset) {
<<<<<<< HEAD
            spawnAssetAt(draggedAsset, snapX, snapY);
=======
            setTokensOnMap(prev => [...prev, {
                ...draggedAsset,
                id: Date.now().toString(),
                x: snapX,
                y: snapY,
                size: 1,
                isLocked: false
            }]);
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
            setDraggedAsset(null);
        }
    };

<<<<<<< HEAD
    const moveTokenByStep = (tokenId, dxCells, dyCells, e) => {
        if (e) e.stopPropagation();
        setTokensOnMap(prev => prev.map(t => {
            if (t.id !== tokenId) return t;
            if (t.isDead) {
                pushLog(`⛔ ${t.name} cannot move — dead.`);
                return t;
            }
            if (t.isDowned) {
                pushLog(`⛔ ${t.name} cannot move — downed (0 HP).`);
                return t;
            }
            const nextX = Math.max(0, t.x + dxCells * GRID_SIZE);
            const nextY = Math.max(0, t.y + dyCells * GRID_SIZE);
            const dirLabel = dxCells > 0 ? 'right' : dxCells < 0 ? 'left' : dyCells > 0 ? 'down' : 'up';
            pushLog(`${t.name} (${t.ownerName || 'Player'}) moves ${dirLabel}`);
            return { ...t, x: nextX, y: nextY };
        }));
    };

    const handleTokenAttack = (attackerToken, e) => {
        if (e) e.stopPropagation();
        if (attackerToken.isDead || attackerToken.isDowned) {
            pushLog(`⛔ ${attackerToken.name} cannot attack.`);
            return;
        }

        const roll = Math.floor(Math.random() * 20) + 1;
        const atkBonus = attackerToken.atkBonus ?? 3;
        const dmgDie = attackerToken.dmgDice ?? 6;
        const dmg = Math.floor(Math.random() * dmgDie) + 1 + Math.max(0, Math.floor(atkBonus / 2));
        setDiceHistory(prev => [...prev, { value: roll, d: 20 }]);

        const potentialTargets = tokensOnMap.filter(
            t => t.id !== attackerToken.id && t.kind !== 'map' && t.kind !== 'obstacle' && !t.isDead
        );

        if (potentialTargets.length === 0) {
            pushLog(`⚔️ ${attackerToken.name} swings at nothing (d20: ${roll} + ${atkBonus}, dmg: ${dmg})`);
            return;
        }

        const target = [...potentialTargets].sort((a, b) => {
            const distA = Math.hypot(a.x - attackerToken.x, a.y - attackerToken.y);
            const distB = Math.hypot(b.x - attackerToken.x, b.y - attackerToken.y);
            return distA - distB;
        })[0];

        const totalAttack = roll + atkBonus;
        const targetAc = target.ac ?? 12;

        if (roll === 1) {
            pushLog(`🎲 Critical miss! ${attackerToken.name} rolled 1 against ${target.name}.`);
            return;
        }

        if (roll !== 20 && totalAttack < targetAc) {
            pushLog(`🛡️ Miss! ${attackerToken.name} -> ${target.name} (${totalAttack} vs AC ${targetAc})`);
            return;
        }

        const finalDmg = roll === 20 ? dmg * 2 : dmg;
        pushLog(`⚔️ ${attackerToken.name} hits ${target.name} (${roll === 20 ? 'CRIT!' : `${totalAttack} vs AC ${targetAc}`}) for ${finalDmg} dmg.`);
        applyHpChange(target.id, -finalDmg, attackerToken.name);
    };

    const cycleTokenOwner = (tokenId, e) => {
        if (e) e.stopPropagation();
        const activePlayers = playersList.filter(p => p.active).map(p => p.name);
        const owners = [...activePlayers, 'GM (Enemy)'];
        setTokensOnMap(prev => prev.map(t => {
            if (t.id !== tokenId) return t;
            const currentIdx = owners.indexOf(t.ownerName);
            const nextOwner = owners[(currentIdx + 1) % owners.length];
            pushLog(`Assigned ${t.name} to ${nextOwner}`);
            return { ...t, ownerName: nextOwner };
        }));
    };

    const handleNextTurn = () => {
        if (turnEntries.length === 0) return;
        const idx = turnEntries.findIndex(item => item.turnId === activeTurnId);
        const nextIdx = idx === -1 ? 0 : (idx + 1) % turnEntries.length;
        const nextEntry = turnEntries[nextIdx];
        setActiveTurnId(nextEntry.turnId);
        if (nextEntry.tokenId) {
            setSelectedTokenIds([nextEntry.tokenId]);
        } else {
            setSelectedTokenIds([]);
        }
        pushLog(`Turn: ${nextEntry.name} (${nextEntry.owner})`);
    };

    const handleRemoveTokenFromGrid = (id) => {
        const removed = tokensOnMap.find(t => t.id === id);
        if (removed) {
            pushLog(`Removed ${removed.name} from map`);
        }
        setTokensOnMap(prev => prev.filter(t => t.id !== id));
        setSelectedTokenIds(prev => prev.filter(itemId => itemId !== id));
    };

    const handleAssetImport = (e, cat) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const cleanName = file.name.replace(/\.[^/.]+$/, '');
        const kind = cat === 'enemies' ? 'monster' : cat === 'attachments' ? 'obstacle' : cat === 'maps' ? 'map' : 'human';
        const icon = kind === 'monster' ? '👹' : kind === 'obstacle' ? '🧱' : kind === 'map' ? '🗺️' : '🧑';
        setCustomAssets(prev => [
            ...prev,
            {
                id: `custom-${Date.now()}`,
                name: cleanName,
                icon,
                kind,
                category: cat === 'all' ? 'characters' : cat,
                isFavorite: false,
                hp: kind === 'obstacle' || kind === 'map' ? 0 : 15,
                maxHp: kind === 'obstacle' || kind === 'map' ? 0 : 15,
                ac: 13,
                atkBonus: 4,
                dmgDice: 6
            }
        ]);
    };

=======
    const handleRemoveTokenFromGrid = (id) => { if (typeof setTokensOnMap === 'function') setTokensOnMap(prev => prev.filter(t => t.id !== id)); };
    const handleAssetImport = (e, cat) => { };
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
    const toggleFavorite = (id, e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        setCustomAssets(prev => prev.map(a => a.id === id ? { ...a, isFavorite: !a.isFavorite } : a));
    };

<<<<<<< HEAD
    const confirmKickPlayer = () => {
        if (playerToKick) {
            pushLog(`Kicked ${playerToKick.name} from room`);
            setPlayersList(prev => prev.filter(p => p.id !== playerToKick.id));
            setPlayerToKick(null);
        }
    };

    const copyRoomCode = () => {
        navigator.clipboard.writeText(roomId || '');
=======
    const confirmKickPlayer = async (e) => {
        if (!playerToKick) {return}
        e.preventDefault();

        try{
            const res = await fetch(`${API_URL}/roomPlayers/?userID=${playerToKick.id}&roomID=${roomId}`, {
                method: 'DELETE',
            });
            const data = await res.json()
            
        }
        catch(err)
        {
            console.error(err)
        }
        setPlayersList(prev => prev.filter(p => p.id !== playerToKick.id));
        handleRefreshPlayerList()

        
        setPlayerToKick(null);
    };

    const copyRoomCode = () => {
        navigator.clipboard.writeText(roomCode || '');
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
        setCopyNotification(true);
        setTimeout(() => {
            setCopyNotification(false);
        }, 2000);
    };

    const displayAssets = Array.isArray(customAssets) ? customAssets.filter(asset => asset.category === activeToolboxTab) : [];

    const filteredManagerAssets = Array.isArray(customAssets) ? customAssets.filter(asset => {
        const matchesTab = managerTab === 'all' || asset.category === managerTab;
        const matchesFav = !showOnlyFavorites || asset.isFavorite;
        const matchesSearch = asset.name ? asset.name.toLowerCase().includes((managerSearch || '').toLowerCase()) : false;
        return matchesTab && matchesFav && matchesSearch;
    }) : [];

<<<<<<< HEAD
    const rollADice = (type) => {
        const roll = Math.floor(Math.random() * type) + 1;
        const dice = { value: roll, d: type };
        setDiceHistory(prev => [...prev, dice]);
        pushLog(`Rolled d${type}: ${roll}`);
    };

    const activeTurnTokenId = activeTurnId && activeTurnId.startsWith('token:')
        ? activeTurnId.replace('token:', '')
        : null;

    const inspectedToken = selectedTokenIds.length === 1
        ? tokensOnMap.find(t => t.id === selectedTokenIds[0])
        : null;

    const searchedAssets = customAssets.filter(
        a => a && a.name && a.name.toLowerCase().includes((searchQuery || '').toLowerCase())
    );

    return (
        <div className="room-workspace" onClick={() => setSelectedTokenIds([])} onContextMenu={(e) => e.preventDefault()}>
            <div className="vtt-header">
                <div className="vtt-header-left">
                    <div className="vtt-header-icons-group">
                        <div className="vtt-player-profile-node" title="Player Profile Settings">
                            <span>👤</span>
                        </div>

                        <div className="vtt-session-management-container">
                            <button
                                type="button"
                                className={`vtt-players-toggle-btn ${activeHeaderTab === 'players' ? 'active' : ''}`}
                                onClick={() => toggleHeaderTab('players')}
                                title="Room & Players"
                            >
                                <span>👥</span>
                            </button>

                            {activeHeaderTab === 'players' && (
=======
    const rollADice = (type) =>{
        const roll = Math.floor(Math.random()*type)+1;
        const dice = {"value": roll, "d": type}
        setDiceHistory(prev => [...prev, dice]);
        console.log(dice);
    };

    return (
        <div className="room-workspace" onClick={() => {
            setSelectedTokenIds([]);
            setIsPlayersMenuOpen(false);
        }} onContextMenu={(e) => e.preventDefault()}>
            <div className="vtt-header">
                <div className="vtt-header-left">
                    <div className="vtt-header-icons-group">
                        <div className="vtt-player-profile-node" onClick={(e) => { e.stopPropagation(); }} title="Player Profile Settings">
                            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                        </div>

                        <div className="vtt-session-management-container" onClick={(e) => e.stopPropagation()}>
                            <button
                                type="button"
                                className={`vtt-players-toggle-btn ${isPlayersMenuOpen ? 'active' : ''}`}
                                onClick={() => handleOpenPlayerManu()}
                                title="Manage Room & Players"
                            >
                                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                            </button>

                            {isPlayersMenuOpen && (
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                                <div className="vtt-players-dropdown-card">
                                    <div className="dropdown-section">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                            <label className="section-micro-title" style={{ margin: 0 }}>ROOM CODE</label>
<<<<<<< HEAD
                                            <span style={{ fontSize: '11px', color: '#4caf50', background: 'rgba(76, 175, 80, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>● Open</span>
                                        </div>
                                        <div className="room-code-share-row">
                                            <span className="room-code-text" onClick={copyRoomCode} style={{ cursor: 'pointer' }} title="Click to copy">{isCodeVisible ? roomId : "••••••"}</span>
=======
                                            <span style={{ fontSize: '11px', color: '#4caf50', background: 'rgba(76, 175, 80, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>● Otwarty</span>
                                        </div>
                                        <div className="room-code-share-row">
                                            <span className="room-code-text" onClick={copyRoomCode} style={{ cursor: 'pointer' }} title="Click to copy">{isCodeVisible ? roomCode : "••••••"}</span>
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                                            <div className="room-code-actions">
                                                <button type="button" className="visibility-toggle-btn" onClick={() => setIsCodeVisible(!isCodeVisible)}>👁</button>
                                                <button type="button" className="copy-code-btn" onClick={copyRoomCode}>Copy</button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="dropdown-players-list">
                                        {Array.isArray(playersList) && playersList.map(player => (
                                            <div key={player?.id || Math.random()} className="player-list-item-row">
                                                <div className="player-info-meta">
                                                    <span className={`status-dot ${player?.active ? 'online' : ''}`}></span>
<<<<<<< HEAD
                                                    <span className="player-name-string">{player?.name || 'Unknown player'}</span>
                                                </div>
                                                <span className="player-role-pill">{player?.role || 'Player'}</span>
                                                {role === 'GM' && !player?.isOwner && (
                                                    <button
                                                        type="button"
                                                        className="player-kick-action-btn"
=======
                                                    <span className="player-name-string">{player?.name || 'Nieznany gracz'}</span>
                                                </div>
                                                <span className="player-role-pill">{player?.role || 'Player'}</span>
                                                {role === 'GM' && !player?.isOwner && (
                                                    <button 
                                                        type="button" 
                                                        className="player-kick-action-btn" 
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setPlayerToKick(player);
                                                        }}
                                                    >
                                                        Kick
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
<<<<<<< HEAD

                        <div>
                            <button
                                type="button"
                                className={`vtt-players-toggle-btn ${activeHeaderTab === 'dice' ? 'active' : ''}`}
                                onClick={() => toggleHeaderTab('dice')}
                                title="Dice Roller"
                            >
                                🎲
                            </button>
                            {activeHeaderTab === 'dice' && (
=======
                        <div onClick={(e) => e.stopPropagation()}>
                            <button
                                type="button"
                                className={`vtt-players-toggle-btn ${isDiceMenuOpen ? 'active' : ''}`}
                                onClick={() => setIsDiceMenuOpen(!isDiceMenuOpen)}
                                title="Manage Dice"
                            >
                                🎲
                            </button>
                            {isDiceMenuOpen && (
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                                <div className="vtt-players-dropdown-card">
                                    <div className="room-code-share-row">
                                        <button type="button" className="visibility-toggle-btn" onClick={() => rollADice(4)}>d4</button>
                                        <button type="button" className="visibility-toggle-btn" onClick={() => rollADice(6)}>d6</button>
                                        <button type="button" className="visibility-toggle-btn" onClick={() => rollADice(8)}>d8</button>
                                        <button type="button" className="visibility-toggle-btn" onClick={() => rollADice(12)}>d12</button>
                                        <button type="button" className="visibility-toggle-btn" onClick={() => rollADice(20)}>d20</button>
                                    </div>
<<<<<<< HEAD
                                    <div style={{ height: '150px', overflow: 'auto' }}>
                                        {Array.isArray(diceHistory) && diceHistory.map((dice, idx) => (
                                            <div key={idx}>
                                                rolled <span style={{ color: 'cyan' }}>{dice.value}</span> with <span style={{ color: 'cyan' }}>d{dice.d}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <button
                            type="button"
                            className={`vtt-players-toggle-btn ${activeHeaderTab === 'queue' ? 'active' : ''}`}
                            onClick={() => toggleHeaderTab('queue')}
                            title="Turn Queue"
                        >
                            <span>⚔️</span>
                        </button>

                        <button
                            type="button"
                            className={`vtt-players-toggle-btn ${activeHeaderTab === 'history' ? 'active' : ''}`}
                            onClick={() => toggleHeaderTab('history')}
                            title="Action History"
                        >
                            <span>📜</span>
                        </button>
                    </div>

                    <span className="vtt-session-title">Session: <strong>{roomName || 'None'}</strong> <span className="vtt-role-tag">[{role || 'None'}]</span></span>
=======
                                    <div style={{height: '150px', overflow: 'auto'}}>
                                        {Array.isArray(diceHistory) && diceHistory.map(dice => (
                                            <div key={Math.random()}>
                                                rolled <span style={{color: 'cyan'}}>{dice['value']}</span> with <span style={{color: 'cyan'}}>d{dice['d']}</span>
                                            </div>
                                        ))}
                                    </div>

                                </div>
                            )}
                        </div>
                    </div>

                    <span className="vtt-session-title">Sesja: <strong>{roomName || 'Brak'}</strong> <span className="vtt-role-tag">[{role || 'Brak'}]</span></span>
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                </div>
                <button type="button" className="leave-btn" onClick={onLeave}>Leave Room</button>
            </div>

            <div className="vtt-main-area" style={{ display: 'flex', width: '100%', height: 'calc(100vh - 50px)', position: 'relative', overflow: 'hidden' }}>
                <div style={{ flex: 1, height: '100%', overflow: 'auto', position: 'relative' }} onWheel={handleWheelZoom}>
                    <div
                        ref={canvasRef}
                        className="vtt-grid-canvas"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={handleGridDrop}
                        onMouseDown={handleCanvasMouseDown}
                        onMouseMove={handleCanvasMouseMove}
                        onMouseUp={handleCanvasMouseUp}
                        onMouseLeave={handleCanvasMouseUp}
<<<<<<< HEAD
                        style={{
                            backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
                            transform: `scale(${zoom})`,
                            transformOrigin: 'top left',
                            width: '10000px',
=======
                        style={{ 
                            backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
                            transform: `scale(${zoom})`,
                            transformOrigin: 'top left',
                            width: '10000px', 
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                            height: '10000px',
                            cursor: activeTool === 'ping' ? 'crosshair' : (activeTool === 'fog' ? 'crosshair' : (isSelecting ? 'crosshair' : 'default')),
                            position: 'relative'
                        }}
                    >
<<<<<<< HEAD
                        {Array.from({ length: 40 }).map((_, rx) =>
=======
                        {/* WIZUALIZACJA MGŁY WOJNY */}
                        {Array.from({ length: 40 }).map((_, rx) => 
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                            Array.from({ length: 40 }).map((_, ry) => {
                                const cellKey = `${rx},${ry}`;
                                const isRevealed = revealedCells.has(cellKey);
                                if (isRevealed) return null;
                                return (
<<<<<<< HEAD
                                    <div
                                        key={cellKey}
=======
                                    <div 
                                        key={cellKey} 
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                                        style={{
                                            position: 'absolute',
                                            left: `${rx * GRID_SIZE}px`,
                                            top: `${ry * GRID_SIZE}px`,
                                            width: `${GRID_SIZE}px`,
                                            height: `${GRID_SIZE}px`,
                                            backgroundColor: '#121212',
                                            border: '1px solid #222',
                                            zIndex: 5,
                                            pointerEvents: 'none'
                                        }}
                                    />
                                );
                            })
                        )}

<<<<<<< HEAD
=======
                        {/* WIZUALIZACJA PINGÓW (Naprawiona animacja pojedynczego pingu) */}
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                        {pings.map(ping => (
                            <div key={ping.id} style={{
                                position: 'absolute',
                                left: `${ping.x - 20}px`,
                                top: `${ping.y - 20}px`,
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                border: '3px solid #bb86fc',
                                backgroundColor: 'rgba(187, 134, 252, 0.3)',
                                zIndex: 10000,
                                animation: 'pingAnimation 1s linear forwards',
                                pointerEvents: 'none'
                            }} />
                        ))}

<<<<<<< HEAD
=======
                        {/* PROSTOKĄT ZAZNACZANIA */}
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                        {isSelecting && selectionBox && (
                            <div style={{
                                position: 'absolute',
                                border: '1px solid #bb86fc',
                                backgroundColor: activeTool === 'fog' ? 'rgba(255, 255, 255, 0.15)' : 'rgba(187, 134, 252, 0.2)',
                                left: selectionBox.x,
                                top: selectionBox.y,
                                width: selectionBox.width,
                                height: selectionBox.height,
                                pointerEvents: 'none',
                                zIndex: 9999
                            }} />
                        )}

<<<<<<< HEAD
                        {Array.isArray(tokensOnMap) && tokensOnMap.map(token => {
                            const isSelected = selectedTokenIds.includes(token.id);
                            const isCurrentTurn = token.id === activeTurnTokenId && !token.isDead;
                            const tokenSize = (GRID_SIZE * (token.size || 1)) - 4;
                            const maxHp = token.maxHp ?? 10;
                            const currentHp = token.hp ?? maxHp;
                            const hpPercent = maxHp > 0 ? Math.max(0, Math.min(100, (currentHp / maxHp) * 100)) : 0;

                            const bgColor = token.isDead
                                ? '#262626'
                                : token.kind === 'monster'
                                    ? '#5c1d1d'
                                    : token.kind === 'obstacle'
                                        ? '#3a352c'
                                        : '#1e3a5f';

                            return (
                                <div
                                    key={token.id}
                                    draggable={!token.isLocked && !token.isDead && activeTool === 'select'}
                                    onDragStart={() => !token.isLocked && !token.isDead && activeTool === 'select' && setDraggedTokenId(token.id)}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (activeTool !== 'select') return;
                                        if (e.shiftKey) {
                                            setSelectedTokenIds(prev => prev.includes(token.id) ? prev.filter(id => id !== token.id) : [...prev, token.id]);
                                        } else {
                                            setSelectedTokenIds([token.id]);
                                        }
                                    }}
                                    className={`vtt-map-token ${isSelected ? 'selected' : ''}`}
                                    style={{
                                        left: `${token.x}px`,
                                        top: `${token.y}px`,
                                        width: `${tokenSize}px`,
                                        height: `${tokenSize}px`,
                                        backgroundColor: bgColor,
                                        borderRadius: token.kind === 'obstacle' ? '8px' : '50%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#fff',
                                        opacity: token.isDead ? 0.55 : 1,
                                        zIndex: isSelected ? 25 : 10,
                                        outline: isSelected
                                            ? '3px solid #bb86fc'
                                            : isCurrentTurn
                                                ? '3px solid #4caf50'
                                                : token.isDowned
                                                    ? '3px solid #ff9800'
                                                    : '2px solid rgba(255,255,255,0.25)',
                                        userSelect: 'none'
                                    }}
                                >
                                    {token.kind !== 'map' && maxHp > 0 && (
                                        <div style={{
                                            position: 'absolute',
                                            top: '-10px',
                                            width: '48px',
                                            height: '5px',
                                            background: '#111',
                                            borderRadius: '3px',
                                            overflow: 'hidden',
                                            border: '1px solid #444'
                                        }}>
                                            <div style={{
                                                width: `${hpPercent}%`,
                                                height: '100%',
                                                background: hpPercent > 50 ? '#4caf50' : hpPercent > 25 ? '#ff9800' : '#f44336',
                                                transition: 'width 0.2s'
                                            }} />
                                        </div>
                                    )}

                                    <span style={{ fontSize: '22px', lineHeight: 1 }}>
                                        {token.isDead ? '💀' : token.isDowned ? '😵' : (token.icon || '🧑')}
                                    </span>
                                    <span style={{ fontSize: '9px', marginTop: '2px', maxWidth: '52px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {token.kind !== 'map' && maxHp > 0 ? `${currentHp}/${maxHp} HP` : token.name}
                                    </span>

                                    {isSelected && token.kind !== 'map' && (
                                        <div onClick={(e) => e.stopPropagation()} style={{ position: 'absolute', inset: '-34px', pointerEvents: 'none', zIndex: 50 }}>
                                            {token.kind !== 'obstacle' && !token.isDead && !token.isDowned && (
                                                <>
                                                    <button
                                                        type="button"
                                                        title="Move Up"
                                                        onClick={(e) => moveTokenByStep(token.id, 0, -1, e)}
                                                        style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '24px', height: '24px', borderRadius: '50%', border: '1px solid #bb86fc', background: '#1e1e1e', color: '#fff', fontSize: '12px', cursor: 'pointer', pointerEvents: 'auto' }}
                                                    >↑</button>
                                                    <button
                                                        type="button"
                                                        title="Move Down"
                                                        onClick={(e) => moveTokenByStep(token.id, 0, 1, e)}
                                                        style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '24px', height: '24px', borderRadius: '50%', border: '1px solid #bb86fc', background: '#1e1e1e', color: '#fff', fontSize: '12px', cursor: 'pointer', pointerEvents: 'auto' }}
                                                    >↓</button>
                                                    <button
                                                        type="button"
                                                        title="Move Left"
                                                        onClick={(e) => moveTokenByStep(token.id, -1, 0, e)}
                                                        style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: '24px', height: '24px', borderRadius: '50%', border: '1px solid #bb86fc', background: '#1e1e1e', color: '#fff', fontSize: '12px', cursor: 'pointer', pointerEvents: 'auto' }}
                                                    >←</button>
                                                    <button
                                                        type="button"
                                                        title="Move Right"
                                                        onClick={(e) => moveTokenByStep(token.id, 1, 0, e)}
                                                        style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', width: '24px', height: '24px', borderRadius: '50%', border: '1px solid #bb86fc', background: '#1e1e1e', color: '#fff', fontSize: '12px', cursor: 'pointer', pointerEvents: 'auto' }}
                                                    >→</button>
                                                    <button
                                                        type="button"
                                                        title="Attack"
                                                        onClick={(e) => handleTokenAttack(token, e)}
                                                        style={{ position: 'absolute', top: '2px', right: '2px', width: '24px', height: '24px', borderRadius: '50%', border: '1px solid #f44336', background: '#5c1d1d', color: '#fff', fontSize: '11px', cursor: 'pointer', pointerEvents: 'auto' }}
                                                    >⚔️</button>
                                                    <button
                                                        type="button"
                                                        title={`Change owner (current: ${token.ownerName || 'Player'})`}
                                                        onClick={(e) => cycleTokenOwner(token.id, e)}
                                                        style={{ position: 'absolute', top: '2px', left: '2px', width: '24px', height: '24px', borderRadius: '50%', border: '1px solid #00ced1', background: '#163538', color: '#fff', fontSize: '11px', cursor: 'pointer', pointerEvents: 'auto' }}
                                                    >👤</button>
                                                </>
                                            )}

                                            {(token.isDead || token.isDowned) && (
                                                <button
                                                    type="button"
                                                    title="Revive"
                                                    onClick={(e) => handleReviveOrKill(token.id, 'revive', e)}
                                                    style={{ position: 'absolute', bottom: '2px', right: '2px', width: '26px', height: '26px', borderRadius: '50%', border: '1px solid #4caf50', background: '#1b3b1e', color: '#fff', fontSize: '12px', cursor: 'pointer', pointerEvents: 'auto' }}
                                                >💚</button>
                                            )}
                                        </div>
                                    )}

=======
                        {Array.isArray(tokensOnMap) && tokensOnMap.map(token => (
                            <div
                                key={token.id}
                                draggable={!token.isLocked && activeTool === 'select'}
                                onDragStart={() => !token.isLocked && activeTool === 'select' && setDraggedTokenId(token.id)}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (activeTool !== 'select') return;
                                    if (e.shiftKey) {
                                        setSelectedTokenIds(prev => prev.includes(token.id) ? prev.filter(id => id !== token.id) : [...prev, token.id]);
                                    } else {
                                        setSelectedTokenIds([token.id]);
                                    }
                                }}
                                className={`vtt-map-token ${selectedTokenIds.includes(token.id) ? 'selected' : ''}`}
                                style={{
                                    left: `${token.x}px`,
                                    top: `${token.y}px`,
                                    width: `${(GRID_SIZE * (token.size || 1)) - 4}px`,
                                    height: `${(GRID_SIZE * (token.size || 1)) - 4}px`,
                                    backgroundImage: `url(${token.url})`,
                                    zIndex: 10,
                                    outline: selectedTokenIds.includes(token.id) ? '3px solid #bb86fc' : 'none'
                                }}
                            >
                                {!token.isLocked && (
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                                    <span
                                        className="vtt-token-delete-cross"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleRemoveTokenFromGrid(token.id);
                                        }}
                                    >×</span>
<<<<<<< HEAD
                                </div>
                            );
                        })}
                    </div>
                </div>

                {inspectedToken && inspectedToken.kind !== 'map' && (
                    <div
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            position: 'absolute',
                            bottom: '64px',
                            left: '12px',
                            width: '240px',
                            backgroundColor: '#1a1a1a',
                            border: '1px solid #333',
                            borderRadius: '8px',
                            padding: '10px 12px',
                            color: '#eee',
                            zIndex: 90,
                            boxShadow: '0 6px 16px rgba(0,0,0,0.45)',
                            fontSize: '12px'
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <strong>{inspectedToken.icon} {inspectedToken.name}</strong>
                            <span style={{
                                fontSize: '10px',
                                padding: '2px 6px',
                                borderRadius: '4px',
                                background: inspectedToken.isDead ? '#5c1d1d' : inspectedToken.isDowned ? '#5c3b14' : '#1b3b1e',
                                color: '#fff'
                            }}>
                                {inspectedToken.isDead ? 'DEAD' : inspectedToken.isDowned ? 'DOWNED' : 'ALIVE'}
                            </span>
                        </div>

                        <div style={{ color: '#00ced1', fontSize: '11px', marginBottom: '6px' }}>
                            Owner: {inspectedToken.ownerName || 'None'}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', background: '#242424', padding: '5px 8px', borderRadius: '4px' }}>
                            <span>HP: <strong>{inspectedToken.hp ?? 0}/{inspectedToken.maxHp ?? 0}</strong></span>
                            <span>AC: <strong>{inspectedToken.ac ?? 12}</strong></span>
                            <span>ATK: <strong>+{inspectedToken.atkBonus ?? 3}</strong></span>
                        </div>

                        <div style={{ display: 'flex', gap: '6px', marginBottom: '6px' }}>
                            <button
                                type="button"
                                onClick={() => applyHpChange(inspectedToken.id, -3, 'damage')}
                                style={{ flex: 1, padding: '4px', background: '#5c1d1d', color: '#fff', border: '1px solid #f44336', borderRadius: '4px', cursor: 'pointer' }}
                            >-3 HP</button>
                            <button
                                type="button"
                                onClick={() => applyHpChange(inspectedToken.id, 3, 'heal')}
                                style={{ flex: 1, padding: '4px', background: '#1b3b1e', color: '#fff', border: '1px solid #4caf50', borderRadius: '4px', cursor: 'pointer' }}
                            >+3 HP</button>
                        </div>

                        <div style={{ display: 'flex', gap: '6px' }}>
                            {!inspectedToken.isDead ? (
                                <button
                                    type="button"
                                    onClick={(e) => handleReviveOrKill(inspectedToken.id, 'kill', e)}
                                    style={{ flex: 1, padding: '4px', background: '#2b2b2b', color: '#ff6b6b', border: '1px solid #ff6b6b', borderRadius: '4px', cursor: 'pointer', fontSize: '11px' }}
                                >
                                    💀 Kill
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={(e) => handleReviveOrKill(inspectedToken.id, 'revive', e)}
                                    style={{ flex: 1, padding: '4px', background: '#2b2b2b', color: '#4caf50', border: '1px solid #4caf50', borderRadius: '4px', cursor: 'pointer', fontSize: '11px' }}
                                >
                                    💚 Revive
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {activeHeaderTab === 'queue' && (
                    <div
                        style={{
                            position: 'absolute',
                            top: '16px',
                            left: '16px',
                            width: '280px',
                            backgroundColor: '#1a1a1a',
                            border: '1px solid #333',
                            borderRadius: '8px',
                            padding: '12px',
                            color: '#eee',
                            zIndex: 80,
                            boxShadow: '0 6px 16px rgba(0,0,0,0.45)',
                            fontSize: '12px'
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <strong>TURN QUEUE</strong>
                            <button
                                type="button"
                                onClick={() => setActiveHeaderTab(null)}
                                style={{ background: 'transparent', border: 'none', color: '#aaa', cursor: 'pointer', fontSize: '14px' }}
                            >×</button>
                        </div>

                        <div style={{ display: 'flex', gap: '6px', marginBottom: '10px' }}>
                            <button
                                type="button"
                                onClick={handleNextTurn}
                                style={{ flex: 1, padding: '6px', background: '#bb86fc', color: '#000', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}
                            >
                                Next Turn
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveHeaderTab('history')}
                                style={{ padding: '6px 10px', background: '#2a2a2a', color: '#fff', border: '1px solid #444', borderRadius: '4px', cursor: 'pointer' }}
                                title="Open Action Log"
                            >
                                📜 Log ({combatLog.length})
                            </button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '220px', overflowY: 'auto' }}>
                            {turnEntries.map((entry, index) => {
                                const isTurn = entry.turnId === activeTurnId;
                                return (
                                    <div
                                        key={entry.turnId}
                                        onClick={() => {
                                            setActiveTurnId(entry.turnId);
                                            if (entry.tokenId) setSelectedTokenIds([entry.tokenId]);
                                        }}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            padding: '6px 8px',
                                            borderRadius: '6px',
                                            background: isTurn ? 'rgba(76, 175, 80, 0.2)' : '#242424',
                                            border: isTurn ? '1px solid #4caf50' : '1px solid #333',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', paddingRight: '6px' }}>
                                            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                <strong>#{index + 1}</strong> {entry.icon} {entry.name}
                                                {entry.hp !== null ? ` (${entry.hp}/${entry.maxHp} HP)` : ''}
                                            </span>
                                            <span style={{ fontSize: '10px', color: '#00ced1' }}>
                                                Owner: {entry.owner}
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                                            <button type="button" onClick={() => moveTurnEntry(index, -1)} style={{ padding: '2px 6px', background: '#333', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>▲</button>
                                            <button type="button" onClick={() => moveTurnEntry(index, 1)} style={{ padding: '2px 6px', background: '#333', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>▼</button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {activeHeaderTab === 'history' && (
                    <div
                        style={{
                            position: 'absolute',
                            top: '16px',
                            left: '16px',
                            width: '320px',
                            maxHeight: '340px',
                            backgroundColor: '#1a1a1a',
                            border: '1px solid #333',
                            borderRadius: '8px',
                            padding: '12px',
                            color: '#eee',
                            zIndex: 80,
                            boxShadow: '0 6px 16px rgba(0,0,0,0.45)',
                            fontSize: '12px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px'
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #333', paddingBottom: '6px' }}>
                            <strong>📜 ACTION LOG ({combatLog.length})</strong>
                            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                                {combatLog.length > 0 && (
                                    <button
                                        type="button"
                                        onClick={() => setCombatLog([])}
                                        style={{ padding: '2px 8px', background: '#333', color: '#ff6b6b', border: '1px solid #ff6b6b', borderRadius: '4px', cursor: 'pointer', fontSize: '11px' }}
                                    >
                                        Clear
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={() => setActiveHeaderTab(null)}
                                    style={{ background: 'transparent', border: 'none', color: '#aaa', cursor: 'pointer', fontSize: '14px' }}
                                >×</button>
                            </div>
                        </div>

                        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            {combatLog.length === 0 ? (
                                <div style={{ color: '#888', textAlign: 'center', padding: '24px 8px' }}>
                                    No recorded events yet.
                                </div>
                            ) : (
                                combatLog.map(entry => (
                                    <div
                                        key={entry.id}
                                        style={{
                                            padding: '6px 8px',
                                            backgroundColor: '#242424',
                                            borderRadius: '6px',
                                            borderLeft: '3px solid #bb86fc',
                                            color: '#e0e0e0',
                                            fontSize: '12px',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            gap: '8px'
                                        }}
                                    >
                                        <span>{entry.text}</span>
                                        <span style={{ color: '#888', fontSize: '10px', flexShrink: 0 }}>{entry.time}</span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}

                {activeToolboxTab && (
                    <div
                        className="vtt-toolbox-sidebar"
                        style={{ position: 'relative', zIndex: 20, flexShrink: 0, height: '100%', overflowX: 'hidden' }}
                    >
=======
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {activeToolboxTab && (
                    <div className="vtt-toolbox-sidebar" style={{ position: 'relative', zIndex: 20, flexShrink: 0, height: '100%' }}>
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                        <div className="vtt-sidebar-title-bar">
                            <h3>{(activeToolboxTab || '').toUpperCase()}</h3>
                            <button type="button" className="vtt-close-sidebar-btn" onClick={() => setActiveToolboxTab(null)}>×</button>
                        </div>

                        {activeToolboxTab === 'search' ? (
<<<<<<< HEAD
                            <div
                                className="vtt-sidebar-search-block"
                                style={{ display: 'flex', flexDirection: 'column', height: 'calc(100% - 54px)', overflowX: 'hidden', padding: '12px', gap: '10px' }}
                            >
=======
                            <div className="vtt-sidebar-search-block">
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                                <input
                                    type="text"
                                    className="vtt-sidebar-search-input"
                                    placeholder="Search active assets..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
<<<<<<< HEAD
                                    style={{ width: '100%', boxSizing: 'border-box' }}
                                />

                                <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', display: 'flex', flexDirection: 'column', gap: '8px', paddingRight: '2px' }}>
                                    {searchedAssets.length === 0 ? (
                                        <div className="vtt-empty-state">No matching items</div>
                                    ) : (
                                        searchedAssets.map(asset => (
                                            <div
                                                key={asset.id}
                                                draggable
                                                onDragStart={() => setDraggedAsset(asset)}
                                                onClick={() => handleSpawnAssetClick(asset)}
                                                title="Drag to map or click to spawn"
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                    padding: '8px 10px',
                                                    backgroundColor: '#242424',
                                                    border: '1px solid #333',
                                                    borderRadius: '6px',
                                                    cursor: 'grab',
                                                    color: '#fff',
                                                    gap: '10px'
                                                }}
                                            >
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                                                    <span style={{ fontSize: '20px', flexShrink: 0 }}>{asset.icon || '🧑'}</span>
                                                    <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                                                        <span style={{ fontSize: '12px', fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                            {asset.name}
                                                        </span>
                                                        <span style={{ fontSize: '10px', color: '#aaa' }}>
                                                            {asset.category}{asset.maxHp > 0 ? ` • ${asset.maxHp} HP` : ''}
                                                        </span>
                                                    </div>
                                                </div>
                                                <span style={{ fontSize: '11px', color: '#bb86fc', flexShrink: 0 }}>+ Add</span>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        ) : activeToolboxTab === 'notes' ? (
                            <div className="vtt-sidebar-grid-scroll" style={{ overflowX: 'hidden' }}>
                                <textarea className="vtt-sidebar-textarea" placeholder="Type room and campaign notes here..."></textarea>
                            </div>
                        ) : (
                            <div className="vtt-sidebar-grid-scroll" style={{ overflowX: 'hidden' }}>
=======
                                />
                                <div className="vtt-sidebar-grid-scroll">
                                    <div className="vtt-assets-item-grid">
                                        {displayAssets
                                            .filter(a => a && a.name && a.name.toLowerCase().includes((searchQuery || '').toLowerCase()))
                                            .map(asset => (
                                                <div key={asset.id} draggable onDragStart={() => setDraggedAsset(asset)} className="vtt-asset-draggable-card">
                                                    <div className="vtt-asset-img-circle" style={{ backgroundImage: asset.url ? `url(${asset.url})` : 'none' }}></div>
                                                    <div className="vtt-asset-title-text">{asset.name}</div>
                                                </div>
                                            ))}
                                    </div>
                                </div>
                            </div>
                        ) : activeToolboxTab === 'notes' ? (
                            <div className="vtt-sidebar-grid-scroll">
                                <textarea className="vtt-sidebar-textarea" placeholder="Type room and campaign notes here..."></textarea>
                            </div>
                        ) : (
                            <div className="vtt-sidebar-grid-scroll">
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                                {displayAssets.length === 0 ? (
                                    <div className="vtt-empty-state">
                                        No items. <br />Add them via Global Manager.
                                    </div>
                                ) : (
                                    <div className="vtt-assets-item-grid">
                                        {displayAssets.map(asset => (
<<<<<<< HEAD
                                            <div
                                                key={asset.id}
                                                draggable
                                                onDragStart={() => setDraggedAsset(asset)}
                                                onClick={() => handleSpawnAssetClick(asset)}
                                                className="vtt-asset-draggable-card"
                                                title="Drag to map or click to spawn"
                                            >
                                                <div className="vtt-asset-img-circle" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', background: '#2b2b2b' }}>
                                                    {asset.icon || '🧑'}
                                                </div>
=======
                                            <div key={asset.id} draggable onDragStart={() => setDraggedAsset(asset)} className="vtt-asset-draggable-card">
                                                <div className="vtt-asset-img-circle" style={{ backgroundImage: asset.url ? `url(${asset.url})` : 'none' }}></div>
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                                                <div className="vtt-asset-title-text">{asset.name}</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {copyNotification && (
                <div style={{
                    position: 'fixed',
                    bottom: '30px',
                    right: '30px',
                    backgroundColor: '#323232',
                    color: '#fff',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                    border: '1px solid #444',
                    zIndex: 99999,
                    fontSize: '14px',
                    fontWeight: '500'
                }}>
                    Room code copied to clipboard!
                </div>
            )}

            {playerToKick && (
                <div className="vtt-manager-modal-overlay" onClick={() => setPlayerToKick(null)}>
                    <div className="vtt-manager-modal-window" style={{ width: '400px', height: 'auto', padding: '25px', display: 'flex', flexDirection: 'column', gap: '20px' }} onClick={(e) => e.stopPropagation()}>
                        <h3 style={{ color: '#fff', margin: 0 }}>Kick Player</h3>
                        <p style={{ color: '#ccc', margin: 0, fontSize: '14px' }}>
                            Are you sure you want to kick <strong>{playerToKick.name}</strong> from the room?
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
<<<<<<< HEAD
                            <button
                                type="button"
=======
                            <button 
                                type="button" 
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                                onClick={() => setPlayerToKick(null)}
                                style={{ padding: '8px 16px', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                            >
                                Cancel
                            </button>
<<<<<<< HEAD
                            <button
                                type="button"
                                onClick={confirmKickPlayer}
=======
                            <button 
                                type="submit" 
                                onClick={(e) => confirmKickPlayer(e)}
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                                style={{ padding: '8px 16px', background: '#cf6679', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                            >
                                Kick
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div style={{
                position: 'absolute',
<<<<<<< HEAD
                bottom: '12px',
                left: '12px',
                display: 'flex',
                flexDirection: 'row',
                backgroundColor: '#1e1e1e',
                borderRadius: '6px',
                border: '1px solid #333',
                zIndex: 100,
                boxShadow: '0 3px 8px rgba(0,0,0,0.35)'
            }}>
                <button
                    type="button"
                    onClick={handleZoomOut}
                    title="Zoom Out"
                    style={{ background: 'transparent', border: 'none', borderRight: '1px solid #333', color: '#fff', fontSize: '14px', width: '28px', height: '28px', cursor: 'pointer', lineHeight: 1 }}
                >-</button>
                <button
                    type="button"
                    onClick={handleZoomIn}
                    title="Zoom In"
                    style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '14px', width: '28px', height: '28px', cursor: 'pointer', lineHeight: 1 }}
                >+</button>
            </div>

=======
                bottom: '90px',
                left: '20px',
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: '#1e1e1e',
                borderRadius: '8px',
                border: '1px solid #333',
                zIndex: 100,
                boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
            }}>
                <button type="button" onClick={handleZoomIn} style={{ background: 'transparent', border: 'none', borderBottom: '1px solid #333', color: '#fff', fontSize: '24px', padding: '10px 15px', cursor: 'pointer', lineHeight: '1' }}>+</button>
                <button type="button" onClick={handleZoomOut} style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '24px', padding: '10px 15px', cursor: 'pointer', lineHeight: '1' }}>-</button>
            </div>

            {/* KOMPAKTOWY PANEL IKON NARĘDZI (Z CZYSTYMI TOOLTIPAMI BEZ NAWIASÓW) */}
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
            <div style={{
                position: 'absolute',
                bottom: '90px',
                right: '20px',
                display: 'flex',
                gap: '4px',
                backgroundColor: '#1e1e1e',
                padding: '6px',
                borderRadius: '8px',
                border: '1px solid #333',
                zIndex: 100,
                boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
            }}>
<<<<<<< HEAD
                <button
                    type="button"
                    onClick={() => setActiveTool('select')}
                    title="Select"
                    style={{
                        background: activeTool === 'select' ? '#bb86fc' : 'transparent',
                        color: activeTool === 'select' ? '#000' : '#aaa',
                        border: 'none',
                        width: '36px',
                        height: '36px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
=======
                <button 
                    type="button" 
                    onClick={() => setActiveTool('select')} 
                    title="Wskaźnik"
                    style={{ 
                        background: activeTool === 'select' ? '#bb86fc' : 'transparent', 
                        color: activeTool === 'select' ? '#000' : '#aaa', 
                        border: 'none', 
                        width: '36px', 
                        height: '36px', 
                        borderRadius: '4px', 
                        cursor: 'pointer', 
                        display: 'flex', 
                        alignItems: 'center', 
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                        justifyContent: 'center',
                        fontSize: '16px'
                    }}
                >
                    ↖
                </button>
<<<<<<< HEAD
                <button
                    type="button"
                    onClick={() => setActiveTool('ping')}
                    title="Ping"
                    style={{
                        background: activeTool === 'ping' ? '#bb86fc' : 'transparent',
                        color: activeTool === 'ping' ? '#000' : '#aaa',
                        border: 'none',
                        width: '36px',
                        height: '36px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
=======
                <button 
                    type="button" 
                    onClick={() => setActiveTool('ping')} 
                    title="Ping"
                    style={{ 
                        background: activeTool === 'ping' ? '#bb86fc' : 'transparent', 
                        color: activeTool === 'ping' ? '#000' : '#aaa', 
                        border: 'none', 
                        width: '36px', 
                        height: '36px', 
                        borderRadius: '4px', 
                        cursor: 'pointer', 
                        display: 'flex', 
                        alignItems: 'center', 
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                        justifyContent: 'center',
                        fontSize: '16px'
                    }}
                >
                    📍
                </button>
                {role === 'GM' && (
<<<<<<< HEAD
                    <button
                        type="button"
                        onClick={() => setActiveTool('fog')}
                        title="Fog of War"
                        style={{
                            background: activeTool === 'fog' ? '#bb86fc' : 'transparent',
                            color: activeTool === 'fog' ? '#000' : '#aaa',
                            border: 'none',
                            width: '36px',
                            height: '36px',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
=======
                    <button 
                        type="button" 
                        onClick={() => setActiveTool('fog')} 
                        title="Mgła Wojny"
                        style={{ 
                            background: activeTool === 'fog' ? '#bb86fc' : 'transparent', 
                            color: activeTool === 'fog' ? '#000' : '#aaa', 
                            border: 'none', 
                            width: '36px', 
                            height: '36px', 
                            borderRadius: '4px', 
                            cursor: 'pointer', 
                            display: 'flex', 
                            alignItems: 'center', 
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                            justifyContent: 'center',
                            fontSize: '16px'
                        }}
                    >
                        🌫️
                    </button>
                )}
            </div>

            {isManagerOpen && (
                <div className="vtt-manager-modal-overlay" onClick={() => setIsManagerOpen(false)}>
                    <div className="vtt-manager-modal-window" onClick={(e) => e.stopPropagation()}>
                        <div className="vtt-modal-sidebar">
                            <div className="modal-sidebar-section">
                                <h4>CATEGORIES</h4>
                                <button type="button" className={`modal-side-btn ${managerTab === 'all' ? 'active' : ''}`} onClick={() => setManagerTab('all')}>All Assets</button>
                                <button type="button" className={`modal-side-btn ${managerTab === 'characters' ? 'active' : ''}`} onClick={() => setManagerTab('characters')}>Characters</button>
<<<<<<< HEAD
                                <button type="button" className={`modal-side-btn ${managerTab === 'enemies' ? 'active' : ''}`} onClick={() => setManagerTab('enemies')}>Enemies</button>
=======
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                                <button type="button" className={`modal-side-btn ${managerTab === 'attachments' ? 'active' : ''}`} onClick={() => setManagerTab('attachments')}>Attachments</button>
                                <button type="button" className={`modal-side-btn ${managerTab === 'maps' ? 'active' : ''}`} onClick={() => setManagerTab('maps')}>Maps</button>
                            </div>
                            <div className="modal-sidebar-section text-top-border">
                                <h4>FILTERS</h4>
                                <button
                                    type="button"
                                    className={`modal-side-btn fav-filter-btn ${showOnlyFavorites ? 'active-fav' : ''}`}
                                    onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
                                >
                                    ★ Favorites Only
                                </button>
                            </div>
                        </div>

                        <div className="vtt-modal-main-content">
                            <div className="vtt-modal-upper-bar">
                                <div className="search-wrap">
                                    <input
                                        type="text"
                                        placeholder="Search asset catalog..."
                                        value={managerSearch}
                                        onChange={(e) => setManagerSearch(e.target.value)}
                                        className="vtt-sidebar-search-input"
                                    />
                                </div>
                                <div className="actions-wrap">
                                    <label className="modal-upload-btn">
                                        + Add
                                        <input type="file" accept="image/*" onChange={(e) => handleAssetImport(e, managerTab)} style={{ display: 'none' }} />
                                    </label>
                                    <button type="button" className="vtt-close-sidebar-btn" style={{ color: '#888', display: 'flex', alignItems: 'center' }} onClick={() => setIsManagerOpen(false)}>×</button>
                                </div>
                            </div>

                            <div className="vtt-modal-grid-viewport">
                                {filteredManagerAssets.length === 0 ? (
                                    <div className="vtt-empty-state" style={{ marginTop: '100px' }}>No matching items in repository</div>
                                ) : (
                                    <div className="vtt-modal-items-grid">
                                        {filteredManagerAssets.map(asset => (
<<<<<<< HEAD
                                            <div key={asset.id} className="vtt-modal-asset-card" style={{ position: 'relative' }}>
                                                <button
                                                    type="button"
                                                    onClick={(e) => toggleFavorite(asset.id, e)}
                                                    title={asset.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                                                    style={{
                                                        position: 'absolute',
                                                        top: '8px',
                                                        right: '8px',
                                                        width: 'auto',
                                                        height: 'auto',
                                                        minWidth: '24px',
                                                        padding: '2px 6px',
                                                        lineHeight: 1,
                                                        fontSize: '15px',
                                                        background: 'transparent',
                                                        border: 'none',
                                                        color: asset.isFavorite ? '#ffd54f' : '#888',
                                                        cursor: 'pointer'
                                                    }}
=======
                                            <div key={asset.id} className="vtt-modal-asset-card">
                                                <button
                                                    type="button"
                                                    className={`asset-fav-star-trigger ${asset.isFavorite ? 'is-fav' : ''}`}
                                                    onClick={(e) => toggleFavorite(asset.id, e)}
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                                                >
                                                    {asset.isFavorite ? '★' : '☆'}
                                                </button>

<<<<<<< HEAD
                                                <div className="vtt-asset-img-circle large" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '34px', background: '#2b2b2b' }}>
                                                    {asset.icon || '🧑'}
                                                </div>
                                                <div className="vtt-asset-title-text" style={{ fontWeight: 'bold', color: '#fff' }}>{asset.name}</div>
                                                <span className="vtt-manager-tag">{asset.category}</span>

                                                <div style={{ display: 'flex', gap: '6px', marginTop: '8px', width: '100%' }}>
                                                    <button
                                                        type="button"
                                                        onClick={(e) => handleSpawnFromManager(asset, e)}
                                                        style={{ flex: 1, padding: '5px 6px', background: '#bb86fc', color: '#000', border: 'none', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}
                                                    >
                                                        + Spawn
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={(e) => handleSendAssetToToolbox(asset, e)}
                                                        style={{ padding: '5px 8px', background: '#2b2b2b', color: '#eee', border: '1px solid #444', borderRadius: '4px', fontSize: '11px', cursor: 'pointer' }}
                                                        title="Open in toolbox tab"
                                                    >
                                                        Dock
                                                    </button>
                                                </div>
=======
                                                <div className="vtt-asset-img-circle large" style={{ backgroundImage: asset.url ? `url(${asset.url})` : 'none' }}></div>
                                                <div className="vtt-asset-title-text" style={{ fontWeight: 'bold', color: '#fff' }}>{asset.name}</div>
                                                <span className="vtt-manager-tag">{asset.category}</span>
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="vtt-bottom-dock">
                <button type="button" onClick={() => setActiveToolboxTab(activeToolboxTab === 'maps' ? null : 'maps')} className={`vtt-dock-icon-btn ${activeToolboxTab === 'maps' ? 'active' : ''}`}>
<<<<<<< HEAD
                    <span>🗺️</span>
                    <span>Maps</span>
                </button>
                <button type="button" onClick={() => setActiveToolboxTab(activeToolboxTab === 'attachments' ? null : 'attachments')} className={`vtt-dock-icon-btn ${activeToolboxTab === 'attachments' ? 'active' : ''}`}>
                    <span>🧱</span>
                    <span>Obstacles</span>
                </button>
                <button type="button" onClick={() => setActiveToolboxTab(activeToolboxTab === 'characters' ? null : 'characters')} className={`vtt-dock-icon-btn ${activeToolboxTab === 'characters' ? 'active' : ''}`}>
                    <span>🧑</span>
                    <span>Characters</span>
                </button>
                <button type="button" onClick={() => setActiveToolboxTab(activeToolboxTab === 'enemies' ? null : 'enemies')} className={`vtt-dock-icon-btn ${activeToolboxTab === 'enemies' ? 'active' : ''}`}>
                    <span>👹</span>
                    <span>Enemies</span>
                </button>
                <button type="button" onClick={() => setActiveToolboxTab(activeToolboxTab === 'notes' ? null : 'notes')} className={`vtt-dock-icon-btn ${activeToolboxTab === 'notes' ? 'active' : ''}`}>
                    <span>📝</span>
                    <span>Notes</span>
                </button>
                <button type="button" onClick={() => setActiveToolboxTab(activeToolboxTab === 'search' ? null : 'search')} className={`vtt-dock-icon-btn ${activeToolboxTab === 'search' ? 'active' : ''}`}>
                    <span>🔍</span>
                    <span>Search</span>
                </button>
                <button type="button" onClick={() => setIsManagerOpen(true)} className={`vtt-dock-icon-btn ${isManagerOpen ? 'active' : ''}`}>
                    <span>🗃️</span>
=======
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                    <span>Maps</span>
                </button>
                <button type="button" onClick={() => setActiveToolboxTab(activeToolboxTab === 'attachments' ? null : 'attachments')} className={`vtt-dock-icon-btn ${activeToolboxTab === 'attachments' ? 'active' : ''}`}>
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                    <span>Attachments</span>
                </button>
                <button type="button" onClick={() => setActiveToolboxTab(activeToolboxTab === 'characters' ? null : 'characters')} className={`vtt-dock-icon-btn ${activeToolboxTab === 'characters' ? 'active' : ''}`}>
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
                    <span>Characters</span>
                </button>
                <button type="button" onClick={() => setActiveToolboxTab(activeToolboxTab === 'notes' ? null : 'notes')} className={`vtt-dock-icon-btn ${activeToolboxTab === 'notes' ? 'active' : ''}`}>
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line></svg>
                    <span>Notes</span>
                </button>
                <button type="button" onClick={() => setActiveToolboxTab(activeToolboxTab === 'search' ? null : 'search')} className={`vtt-dock-icon-btn ${activeToolboxTab === 'search' ? 'active' : ''}`}>
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    <span>Search</span>
                </button>
                <button type="button" onClick={() => setIsManagerOpen(true)} className={`vtt-dock-icon-btn ${isManagerOpen ? 'active' : ''}`}>
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
>>>>>>> 93a7e406c70926b6ef699c5b5653220441ae0025
                    <span>Manager</span>
                </button>
            </div>
        </div>
    );
}