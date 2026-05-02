import { useState } from "react";

const TEMPLATES = [
  // 税金・保険
  { category: "税金・保険", icon: "🏥", label: "国民健康保険料の納付", advice: "コンビニ・口座振替・スマホ払いが使えます。前納割引あり（年払いで数千円お得）。" },
  { category: "税金・保険", icon: "🏛", label: "国民年金の納付", advice: "2年前納で約1.5ヶ月分お得。口座振替でさらに割引。免除・猶予制度もあります。" },
  { category: "税金・保険", icon: "📮", label: "住民税の納付", advice: "年4回払い。給与天引きの場合は確認のみでOK。まとめて前払いも可能です。" },
  { category: "税金・保険", icon: "🏠", label: "固定資産税の納付", advice: "年4回払い。クレカ払いでポイントが貯まります。口座振替が一番手間なし。" },
  { category: "税金・保険", icon: "📊", label: "確定申告の提出", advice: "e-Taxならオンラインで完結。医療費・ふるさと納税・住宅ローン控除は忘れずに。" },
  { category: "税金・保険", icon: "🎁", label: "ふるさと納税の手続き", advice: "ワンストップ特例は翌年1月10日必着。5自治体を超えると確定申告が必要です。" },
  { category: "税金・保険", icon: "📄", label: "生命・医療保険の更新", advice: "更新のタイミングで内容を見直すと◎。不要な特約を外すだけで保険料が下がることも。" },
  { category: "税金・保険", icon: "🚗", label: "自動車保険の更新", advice: "等級を確認してから比較サイトで見積もりを。同じ等級でも会社によって数万円差がでます。" },
  // 行政
  { category: "行政", icon: "🪪", label: "マイナンバーカードの更新", advice: "有効期限の3ヶ月前から更新可能。事前にオンライン予約すると窓口の待ち時間を短縮できます。" },
  { category: "行政", icon: "🛂", label: "パスポートの更新", advice: "有効期限の1年前から申請可能。旅行の6ヶ月前には更新を。オンライン申請が便利です。" },
  { category: "行政", icon: "🚘", label: "運転免許証の更新", advice: "誕生日の前後1ヶ月以内に更新。優良ドライバーはオンライン講習が選べます。" },
  { category: "行政", icon: "🚗", label: "車検の手続き", advice: "有効期限の1ヶ月前から受けられます。ディーラー・専門店・ユーザー車検で費用が大きく異なります。" },
  { category: "行政", icon: "📋", label: "住民票の取得", advice: "マイナンバーカードがあればコンビニで取得可能。コンビニ交付は手数料が窓口より安い場合も。" },
  { category: "行政", icon: "🏡", label: "引越し手続き（転出・転入）", advice: "転出届は引越し前に、転入届は引越し後14日以内に。電気・ガス・水道・郵便転送も忘れずに。" },
  // 子育て
  { category: "子育て", icon: "👶", label: "児童手当の申請・更新", advice: "出生後15日以内に申請すると遡って支給されます。毎年6月に現況届の提出が必要です。" },
  { category: "子育て", icon: "💉", label: "予防接種の予約・受診", advice: "定期接種は公費負担。母子手帳でスケジュールを確認。接種間隔に注意が必要なワクチンがあります。" },
  { category: "子育て", icon: "🏫", label: "保育園・幼稚園の申請", advice: "認可保育園は10〜11月が申請ピーク。就労証明書など書類が多いので早めに準備を。" },
  { category: "子育て", icon: "🏥", label: "乳幼児健診の受診", advice: "1歳半・3歳健診は発達確認の大切な機会。気になることはメモしておくと相談しやすいです。" },
  { category: "子育て", icon: "🎒", label: "入園・入学の準備", advice: "必要なものリストは早めに確認を。名前付けは量が多いのでスタンプやシールが便利です。" },
  { category: "子育て", icon: "🏊", label: "習い事の申込み・更新", advice: "人気の習い事は募集開始と同時に埋まることも。キャンセル待ちの登録も忘れずに。" },
  // 学校・行事
  { category: "学校・行事", icon: "📝", label: "学校のお便り対応", advice: "受け取ったらすぐ写真を撮って保管。返信期限を見落としがちなので期限を必ず確認。" },
  { category: "学校・行事", icon: "🏃", label: "運動会・学芸会の準備", advice: "持ち物・集合時間を事前に確認。場所取りが必要な場合は開門時間をチェック。" },
  { category: "学校・行事", icon: "🍱", label: "遠足・校外学習の準備", advice: "お弁当・持ち物・集合場所を前日に確認。おやつの金額制限がある場合が多いです。" },
  { category: "学校・行事", icon: "📚", label: "個人面談の予約", advice: "希望日時を早めに提出を。気になることはメモしてまとめておくとスムーズです。" },
  { category: "学校・行事", icon: "🎓", label: "PTA・保護者会の出欠", advice: "欠席の場合は早めに連絡を。役員候補になることもあるので内容をよく確認して。" },
  { category: "学校・行事", icon: "🏅", label: "スポーツ大会・発表会", advice: "送迎の時間・場所を事前に確認。写真撮影のルールがある場合も多いです。" },
  // 地域・生活
  { category: "地域・生活", icon: "🏘", label: "町内会・自治会の行事", advice: "年間行事カレンダーを早めに確認。役割分担がある場合は担当を把握しておきましょう。" },
  { category: "地域・生活", icon: "👧", label: "子供会の行事・集金", advice: "集金は期限内に。行事の持ち物・集合場所を前日に確認しておくと安心です。" },
  { category: "地域・生活", icon: "🧹", label: "地域の清掃・ゴミ当番", advice: "当番表を確認して前日に準備を。不参加の場合は早めに連絡するのがマナーです。" },
  { category: "地域・生活", icon: "🗳", label: "選挙の投票", advice: "投票所入場券を確認。期日前投票は投票日前日まで最寄りの期日前投票所で可能です。" },
  // 医療・健康
  { category: "医療・健康", icon: "🏥", label: "定期健診・人間ドック", advice: "年1回は受診を。職場の健診と自治体の健診が重ならないよう確認しましょう。" },
  { category: "医療・健康", icon: "🦷", label: "歯科検診・治療", advice: "3〜6ヶ月ごとの定期検診が理想。予約は早めに。治療は複数回かかることが多いです。" },
  { category: "医療・健康", icon: "👁", label: "眼科・コンタクトの更新", advice: "コンタクトの処方箋は有効期限があります。更新は早めに予約を。" },
  { category: "医療・健康", icon: "💊", label: "薬の定期受診・処方", advice: "残量を確認して受診日を決めましょう。お薬手帳はアプリでも管理できます。" },
  { category: "医療・健康", icon: "📋", label: "病院の紹介状・書類手続き", advice: "紹介状は前の病院に依頼。発行まで数日かかる場合があるので余裕を持って依頼しましょう。" },
  // 金融
  { category: "金融", icon: "💳", label: "クレジットカードの切り替え", advice: "年会費・ポイント還元率・付帯保険を比較。メインカードは1〜2枚に絞るのがおすすめ。" },
  { category: "金融", icon: "🏦", label: "銀行口座の開設・変更", advice: "ネット銀行は手数料が安く金利が高めの傾向。給与振込口座と貯蓄口座を分けると管理しやすいです。" },
  { category: "金融", icon: "📈", label: "NISA・投資口座の手続き", advice: "新NISAは年360万円まで非課税で投資可能。口座開設は無料なので早めに開いておくのが吉。" },
  { category: "金融", icon: "💰", label: "給付金・補助金の申請", advice: "申請しないともらえません。自治体の広報や公式サイトを定期的にチェックする習慣を。" },
  // その他
  { category: "その他", icon: "📦", label: "宅配便の再配達手続き", advice: "不在票のQRコードからオンライン再配達が簡単。宅配ボックスや営業所受け取りも便利です。" },
  { category: "その他", icon: "📱", label: "スマホ・通信の契約変更", advice: "MNPで番号そのまま乗り換え可能。格安SIMへの切り替えで月数千円節約できることも。" },
  { category: "その他", icon: "🔌", label: "電気・ガスの契約手続き", advice: "引越し時は最低1週間前に連絡を。電力自由化でプランを比較するとお得になる場合があります。" },
  { category: "その他", icon: "🐾", label: "ペットの予防接種・健診", advice: "狂犬病予防接種は毎年4〜6月。フィラリア予防薬も忘れずに。動物病院の予約は早めに。" },
  { category: "その他", icon: "🚰", label: "水回り・設備のメンテナンス", advice: "エアコンは年1回フィルター清掃を。給湯器は10年が交換の目安です。" },
];

const CATEGORIES = ["すべて", ...Array.from(new Set(TEMPLATES.map(t => t.category)))];

function getStatus(done, total) {
  const r = total > 0 ? done / total : 0;
  if (r === 1) return { emoji: "🎉", msg: "全部終わった！えらすぎ", sub: "今月はもう何もしたくない", ink: "#1a3a6a", stamp: "#4a8a4a" };
  if (r >= 0.5) return { emoji: "📋", msg: "半分は終わった、まあいっか", sub: "残りは見て見ぬふり…", ink: "#2a5a3a", stamp: "#6a9a6a" };
  if (r > 0) return { emoji: "😅", msg: "やること多すぎw", sub: "誰か代わりにやって", ink: "#7a3a1a", stamp: "#c07040" };
  return { emoji: "😇", msg: "存在を忘れてた", sub: "もう笑うしかない", ink: "#5a1a3a", stamp: "#c04060" };
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("ja-JP", { year: "numeric", month: "short", day: "numeric" });
}

function getDeadlineAlert(deadline) {
  if (!deadline) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(deadline);
  d.setHours(0, 0, 0, 0);
  const diff = Math.round((d - today) / (1000 * 60 * 60 * 24));
  if (diff < 0)  return { label: `⚠️ 期限超過（${Math.abs(diff)}日経過）`, color: "#c03020", bg: "#fff0ee" };
  if (diff === 0) return { label: "🔴 今日が期限！", color: "#c03020", bg: "#fff0ee" };
  if (diff === 1) return { label: "🔴 明日が期限！", color: "#c03020", bg: "#fff0ee" };
  if (diff <= 3)  return { label: `🟠 期限まであと${diff}日`, color: "#c06020", bg: "#fff6ee" };
  if (diff <= 7)  return { label: `🟡 期限まであと${diff}日`, color: "#907020", bg: "#fffaee" };
  return { label: `📅 ${formatDate(deadline)}`, color: "#a09080", bg: null };
}

function Checkbox({ checked, color, size = 18 }) {
  return (
    <svg width={size} height={size} style={{ flexShrink: 0 }}>
      <rect x="2" y="2" width={size - 4} height={size - 4} rx="2"
        fill="none" stroke="#b8a888" strokeWidth="1.5"
        style={{ strokeDasharray: "4 2" }} />
      {checked && <>
        <line x1="5" y1={size / 2} x2={size / 2 - 1} y2={size - 5} stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        <line x1={size / 2 - 1} y1={size - 5} x2={size - 4} y2="5" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      </>}
    </svg>
  );
}

function SubTaskRow({ sub, ink, onToggle, onRemove, onUpdate, showDelete }) {
  const [expanded, setExpanded] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const lineHeight = 36;
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, height: lineHeight }}>
        <div onClick={onToggle} style={{ cursor: "pointer" }}>
          <Checkbox checked={sub.done} color={ink} size={15} />
        </div>
        <p className="jp-hand" onClick={() => setExpanded(!expanded)} style={{
          flex: 1, fontSize: 14,
          color: sub.done ? "#b8a888" : "#3a2a1a",
          textDecoration: sub.done ? "line-through" : "none",
          lineHeight: 1, cursor: "pointer",
        }}>{sub.label}</p>
        {sub.done && sub.completedAt && (
          <p className="jp-hand" style={{ fontSize: 10, color: "#c0b098", flexShrink: 0 }}>{formatDate(sub.completedAt)}</p>
        )}
        {!sub.done && sub.deadline && (() => {
          const alert = getDeadlineAlert(sub.deadline);
          return (
            <p style={{
              fontSize: 10, color: alert.color, flexShrink: 0,
              fontFamily: "'Zen Kurenaido', sans-serif",
              background: alert.bg || "transparent",
              borderRadius: 4, padding: alert.bg ? "1px 4px" : "0",
            }}>{alert.label}</p>
          );
        })()}
        <button onClick={() => setExpanded(!expanded)} style={{
          background: "none", border: "none",
          color: expanded ? ink : "#d0c0a0",
          cursor: "pointer", fontSize: 11, flexShrink: 0,
          fontFamily: "'Zen Kurenaido', sans-serif",
        }}>{expanded ? "▲" : "▼"}</button>
        {showDelete && (
          confirmRemove ? (
            <div style={{ display: "flex", gap: 4 }}>
              <button onClick={onRemove} style={{ background: "#e07050", border: "none", borderRadius: 6, padding: "3px 6px", fontSize: 11, color: "#fff", cursor: "pointer", fontFamily: "'Zen Kurenaido', sans-serif", flexShrink: 0 }}>削除</button>
              <button onClick={() => setConfirmRemove(false)} style={{ background: "transparent", border: "1px solid #d8c8a8", borderRadius: 6, padding: "3px 6px", fontSize: 11, color: "#b8a888", cursor: "pointer", fontFamily: "'Zen Kurenaido', sans-serif", flexShrink: 0 }}>戻す</button>
            </div>
          ) : (
            <button onClick={() => setConfirmRemove(true)} style={{ background: "none", border: "none", color: "#d0c0a0", cursor: "pointer", fontSize: 14 }}>×</button>
          )
        )}
      </div>
      {sub.memo && !expanded && (
        <div style={{ display: "flex", gap: 6, alignItems: "flex-start", marginLeft: 22, padding: "2px 0 4px" }}>
          <span style={{ fontSize: 11, color: "#b8a888", flexShrink: 0 }}>📝</span>
          <p className="jp-hand" style={{ fontSize: 12, color: "#9a8a78", lineHeight: 1.5, whiteSpace: "pre-wrap" }}>{sub.memo}</p>
        </div>
      )}
      {expanded && (
        <div style={{ marginLeft: 22, marginBottom: 6, background: "#f5ede080", borderRadius: 6, padding: "8px 10px", border: "1px dashed #d8c8a8" }}>
          <p className="jp-hand" style={{ fontSize: 11, color: "#b8a888", marginBottom: 4 }}>📅 期限</p>
          <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
            <input
              type="date"
              value={sub.deadline || ""}
              onChange={e => onUpdate({ ...sub, deadline: e.target.value })}
              style={{
                flex: 1, border: "1px solid #d8c8a8", borderRadius: 6,
                padding: "4px 8px", fontSize: 12, color: "#3a2a1a",
                background: "#fffef5", fontFamily: "'Zen Kurenaido', sans-serif",
                boxSizing: "border-box",
              }}
            />
            {sub.deadline && (
              confirmClear ? (
                <div style={{ display: "flex", gap: 4 }}>
                  <button onClick={() => { onUpdate({ ...sub, deadline: "" }); setConfirmClear(false); }} style={{
                    background: "#e07050", border: "none", borderRadius: 6,
                    padding: "4px 8px", fontSize: 11, color: "#fff",
                    cursor: "pointer", fontFamily: "'Zen Kurenaido', sans-serif", flexShrink: 0,
                  }}>削除</button>
                  <button onClick={() => setConfirmClear(false)} style={{
                    background: "transparent", border: "1px solid #d8c8a8", borderRadius: 6,
                    padding: "4px 8px", fontSize: 11, color: "#b8a888",
                    cursor: "pointer", fontFamily: "'Zen Kurenaido', sans-serif", flexShrink: 0,
                  }}>戻す</button>
                </div>
              ) : (
                <button onClick={() => setConfirmClear(true)} style={{
                  background: "transparent", border: "1px dashed #d8c8a8",
                  borderRadius: 6, padding: "4px 8px",
                  fontSize: 11, color: "#b8a888", cursor: "pointer",
                  fontFamily: "'Zen Kurenaido', sans-serif", flexShrink: 0,
                }}>クリア</button>
              )
            )}
          </div>
          <p className="jp-hand" style={{ fontSize: 11, color: "#b8a888", marginBottom: 4 }}>📝 メモ</p>
          <textarea
            value={sub.memo || ""}
            onChange={e => onUpdate({ ...sub, memo: e.target.value })}
            placeholder="期限・備考など..."
            rows={2}
            style={{
              width: "100%", border: "1px solid #d8c8a8", borderRadius: 6,
              padding: "5px 8px", fontSize: 12, color: "#3a2a1a",
              background: "#fffef5", fontFamily: "'Zen Kurenaido', sans-serif",
              resize: "vertical", lineHeight: 1.6, boxSizing: "border-box",
            }}
          />
        </div>
      )}
    </div>
  );
}

function TaskRow({ task, status, onToggle, onRemove, onUpdate, fading }) {
  const [expanded, setExpanded] = useState(false);
  const [newSubLabel, setNewSubLabel] = useState("");
  const [confirmClearDeadline, setConfirmClearDeadline] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const lineHeight = 36;

  const addSub = () => {
    if (!newSubLabel.trim()) return;
    onUpdate({ ...task, subtasks: [...(task.subtasks || []), { id: Date.now(), label: newSubLabel.trim(), done: false, memo: "" }] });
    setNewSubLabel("");
  };
  const toggleSub = (subId) => onUpdate({ ...task, subtasks: task.subtasks.map(s => s.id === subId ? { ...s, done: !s.done, completedAt: !s.done ? new Date().toISOString() : null } : s) });
  const removeSub = (subId) => onUpdate({ ...task, subtasks: task.subtasks.filter(s => s.id !== subId) });
  const updateSub = (updated) => onUpdate({ ...task, subtasks: task.subtasks.map(s => s.id === updated.id ? updated : s) });

  const subDone = (task.subtasks || []).filter(s => s.done).length;
  const subTotal = (task.subtasks || []).length;

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, height: lineHeight }}>
        <div onClick={onToggle} style={{ cursor: "pointer" }}>
          <Checkbox checked={task.done || fading} color={status.ink} />
        </div>
        <div onClick={() => setExpanded(!expanded)} style={{ flex: 1, cursor: "pointer", minWidth: 0 }}>
          <p className="jp-hand" style={{
            fontSize: 17, color: task.done ? "#b8a888" : "#3a2a1a",
            textDecoration: task.done ? "line-through" : "none",
            textDecorationColor: status.ink, lineHeight: 1,
          }}>
            {task.label}
            {subTotal > 0 && <span style={{ fontSize: 11, color: "#b8a888", marginLeft: 6 }}>({subDone}/{subTotal})</span>}
          </p>
          {task.deadline && !task.done && (() => {
            const alert = getDeadlineAlert(task.deadline);
            return (
              <p style={{
                fontSize: 10, fontFamily: "'Zen Kurenaido', sans-serif",
                color: alert.color, marginTop: 1,
                background: alert.bg || "transparent",
                display: "inline-block", borderRadius: 4,
                padding: alert.bg ? "1px 4px" : "0",
              }}>{alert.label}</p>
            );
          })()}
        </div>
        <button onClick={() => setExpanded(!expanded)} style={{
          background: "none", border: "none", color: expanded ? status.ink : "#d0c0a0",
          cursor: "pointer", fontSize: 13, flexShrink: 0, fontFamily: "'Zen Kurenaido', sans-serif",
        }}>{expanded ? "▲" : "▼"}</button>
        {confirmRemove ? (
          <div style={{ display: "flex", gap: 4 }}>
            <button onClick={onRemove} style={{ background: "#e07050", border: "none", borderRadius: 6, padding: "4px 8px", fontSize: 11, color: "#fff", cursor: "pointer", fontFamily: "'Zen Kurenaido', sans-serif", flexShrink: 0 }}>削除</button>
            <button onClick={() => setConfirmRemove(false)} style={{ background: "transparent", border: "1px solid #d8c8a8", borderRadius: 6, padding: "4px 8px", fontSize: 11, color: "#b8a888", cursor: "pointer", fontFamily: "'Zen Kurenaido', sans-serif", flexShrink: 0 }}>戻す</button>
          </div>
        ) : (
          <button onClick={() => setConfirmRemove(true)} style={{ background: "none", border: "none", color: "#d0c0a0", cursor: "pointer", fontSize: 16, flexShrink: 0 }}>×</button>
        )}
      </div>

      {((task.subtasks || []).length > 0 || task.memo) && (
        <div style={{ marginLeft: 28, marginBottom: 4 }}>
          {(task.subtasks || []).map(sub => (
            <SubTaskRow key={sub.id} sub={sub} ink={status.ink}
              onToggle={() => toggleSub(sub.id)} onRemove={() => removeSub(sub.id)}
              onUpdate={updateSub} showDelete={expanded} />
          ))}
          {task.memo && (
            <div style={{ display: "flex", gap: 6, alignItems: "flex-start", padding: "4px 0 6px" }}>
              <span style={{ fontSize: 12, color: "#b8a888", flexShrink: 0 }}>📝</span>
              <p className="jp-hand" style={{ fontSize: 13, color: "#9a8a78", lineHeight: 1.5, whiteSpace: "pre-wrap" }}>{task.memo}</p>
            </div>
          )}
        </div>
      )}

      {expanded && (
        <div style={{ marginLeft: 28, marginBottom: 8, background: "#f5ede080", borderRadius: 6, padding: "10px 12px", border: "1px dashed #d8c8a8" }}>
          {/* アドバイス */}
          {task.advice && (
            <div style={{
              background: "#fffbe8", border: "1px solid #e8d870",
              borderRadius: 6, padding: "8px 10px", marginBottom: 12,
              display: "flex", gap: 6, alignItems: "flex-start",
            }}>
              <span style={{ fontSize: 13, flexShrink: 0 }}>💡</span>
              <div>
                <p className="jp-hand" style={{ fontSize: 12, color: "#7a6a20", lineHeight: 1.6 }}>{task.advice}</p>
                <p className="jp-hand" style={{ fontSize: 10, color: "#b8a888", marginTop: 4 }}>※目安です。最新情報は各窓口でご確認を</p>
              </div>
            </div>
          )}
          <p className="jp-hand" style={{ fontSize: 11, color: "#b8a888", marginBottom: 4 }}>📅 期限</p>
          <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
            <input
              type="date"
              value={task.deadline || ""}
              onChange={e => onUpdate({ ...task, deadline: e.target.value })}
              style={{
                flex: 1, border: "1px solid #d8c8a8", borderRadius: 6,
                padding: "5px 8px", fontSize: 13, color: "#3a2a1a",
                background: "#fffef5", fontFamily: "'Zen Kurenaido', sans-serif",
                boxSizing: "border-box",
              }}
            />
            {task.deadline && (
              confirmClearDeadline ? (
                <div style={{ display: "flex", gap: 4 }}>
                  <button onClick={() => { onUpdate({ ...task, deadline: "" }); setConfirmClearDeadline(false); }} style={{
                    background: "#e07050", border: "none", borderRadius: 6,
                    padding: "5px 8px", fontSize: 11, color: "#fff",
                    cursor: "pointer", fontFamily: "'Zen Kurenaido', sans-serif", flexShrink: 0,
                  }}>削除</button>
                  <button onClick={() => setConfirmClearDeadline(false)} style={{
                    background: "transparent", border: "1px solid #d8c8a8", borderRadius: 6,
                    padding: "5px 8px", fontSize: 11, color: "#b8a888",
                    cursor: "pointer", fontFamily: "'Zen Kurenaido', sans-serif", flexShrink: 0,
                  }}>戻す</button>
                </div>
              ) : (
                <button onClick={() => setConfirmClearDeadline(true)} style={{
                  background: "transparent", border: "1px dashed #d8c8a8",
                  borderRadius: 6, padding: "5px 8px",
                  fontSize: 11, color: "#b8a888", cursor: "pointer",
                  fontFamily: "'Zen Kurenaido', sans-serif", flexShrink: 0,
                }}>クリア</button>
              )
            )}
          </div>
          {/* 小タスク追加 */}
          <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
            <input value={newSubLabel} onChange={e => setNewSubLabel(e.target.value)}
              onKeyDown={e => e.key === "Enter" && !e.nativeEvent.isComposing && addSub()}
              placeholder="小タスクを追加..."
              style={{ flex: 1, border: "1px solid #d8c8a8", borderRadius: 6, padding: "5px 8px", fontSize: 13, color: "#3a2a1a", background: "#fffef5", fontFamily: "'Zen Kurenaido', sans-serif" }} />
            <button onClick={addSub} style={{ background: "#c8a870", border: "none", borderRadius: 6, padding: "5px 10px", color: "#fff", fontWeight: 700, fontSize: 12, cursor: "pointer", fontFamily: "'Zen Kurenaido', sans-serif" }}>追加</button>
          </div>
          {/* メモ */}
          <p className="jp-hand" style={{ fontSize: 11, color: "#b8a888", marginBottom: 4 }}>📝 メモ</p>
          <textarea value={task.memo || ""} onChange={e => onUpdate({ ...task, memo: e.target.value })}
            placeholder="金額・備考など..." rows={2}
            style={{ width: "100%", border: "1px solid #d8c8a8", borderRadius: 6, padding: "6px 8px", fontSize: 13, color: "#3a2a1a", background: "#fffef5", fontFamily: "'Zen Kurenaido', sans-serif", resize: "vertical", lineHeight: 1.6, boxSizing: "border-box" }} />
        </div>
      )}
    </div>
  );
}

// アーカイブ: 月ごとにグループ化して表示
function Archive({ archived, tasks, onClose, onRestore }) {
  // 完了済みを月ごとにグループ化
  const grouped = archived.reduce((acc, t) => {
    const key = t.completedAt.slice(0, 7);
    if (!acc[key]) acc[key] = [];
    acc[key].push(t);
    return acc;
  }, {});

  // アクティブなタスクの期限も月ごとに集計
  const deadlineByMonth = tasks.reduce((acc, t) => {
    if (t.deadline) {
      const key = t.deadline.slice(0, 7);
      acc[key] = (acc[key] || 0) + 1;
    }
    return acc;
  }, {});

  // 全月を統合してソート（過去6ヶ月）
  const allMonths = Array.from(new Set([
    ...Object.keys(grouped),
    ...Object.keys(deadlineByMonth),
  ])).sort((a, b) => b.localeCompare(a)).slice(0, 6).reverse();

  const maxVal = Math.max(
    ...allMonths.map(m => Math.max(grouped[m]?.length || 0, deadlineByMonth[m] || 0)),
    1
  );

  const months = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 100, overflowY: "auto", padding: "32px 16px 60px" }}>
      <div style={{ maxWidth: 400, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <p className="jp-pop" style={{ fontSize: 18, color: "#fffef5" }}>完了した書類 📚</p>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 20, padding: "6px 14px", color: "#fffef5", cursor: "pointer", fontFamily: "'Zen Kurenaido', sans-serif", fontSize: 13 }}>閉じる</button>
        </div>

        {/* 月ごとの忙しさグラフ */}
        {allMonths.length > 0 && (
          <div style={{ position: "relative", marginBottom: 24 }}>
            <div style={{ position: "absolute", inset: 0, background: "#f5edd8", borderRadius: 2, transform: "rotate(0.5deg) translate(2px, 2px)" }} />
            <div style={{ position: "relative", background: "#fffef5", border: "1px solid #ddd5c0", borderRadius: 2, padding: "16px 16px 12px", boxShadow: "2px 3px 8px rgba(0,0,0,0.12)" }}>
              <p className="jp-hand" style={{ fontSize: 13, color: "#6a5a4a", fontWeight: 700, marginBottom: 16 }}>📊 月ごとの忙しさ</p>

              {/* 凡例 */}
              <div style={{ display: "flex", gap: 16, marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: "#c8a870" }} />
                  <p className="jp-hand" style={{ fontSize: 11, color: "#9a8a78" }}>期限あり</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: "#8ab87a" }} />
                  <p className="jp-hand" style={{ fontSize: 11, color: "#9a8a78" }}>完了</p>
                </div>
              </div>

              {/* グラフ */}
              {allMonths.map(month => {
                const deadlineCount = deadlineByMonth[month] || 0;
                const doneCount = grouped[month]?.length || 0;
                const monthLabel = new Date(month + "-01").toLocaleDateString("ja-JP", { month: "short" });
                return (
                  <div key={month} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                      <p className="jp-hand" style={{ fontSize: 11, color: "#9a8a78", width: 28, flexShrink: 0 }}>{monthLabel}</p>
                      <div style={{ flex: 1 }}>
                        {/* 期限バー */}
                        {deadlineCount > 0 && (
                          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                            <div style={{
                              height: 12, borderRadius: 3,
                              width: `${(deadlineCount / maxVal) * 100}%`,
                              background: "linear-gradient(90deg, #c8a870, #e0c090)",
                              minWidth: 4, transition: "width 0.5s ease",
                            }} />
                            <p className="jp-hand" style={{ fontSize: 10, color: "#c8a870", flexShrink: 0 }}>{deadlineCount}件</p>
                          </div>
                        )}
                        {/* 完了バー */}
                        {doneCount > 0 && (
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <div style={{
                              height: 12, borderRadius: 3,
                              width: `${(doneCount / maxVal) * 100}%`,
                              background: "linear-gradient(90deg, #8ab87a, #a8d898)",
                              minWidth: 4, transition: "width 0.5s ease",
                            }} />
                            <p className="jp-hand" style={{ fontSize: 10, color: "#6a9a5a", flexShrink: 0 }}>{doneCount}件</p>
                          </div>
                        )}
                        {deadlineCount === 0 && doneCount === 0 && (
                          <p className="jp-hand" style={{ fontSize: 10, color: "#c8b898" }}>記録なし</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {months.length === 0 && (
          <p className="jp-hand" style={{ color: "#b8a888", textAlign: "center", marginTop: 20 }}>まだ完了した書類はありません</p>
        )}

        {months.map(month => (
          <div key={month} style={{ marginBottom: 20 }}>
            <div style={{ position: "relative", marginBottom: 2 }}>
              <div style={{ position: "absolute", inset: 0, background: "#f5edd8", borderRadius: 2, transform: "rotate(0.5deg) translate(2px, 2px)" }} />
              <div style={{ position: "relative", background: "#fffef5", border: "1px solid #ddd5c0", borderRadius: 2, padding: "10px 16px 6px 20px", boxShadow: "2px 3px 8px rgba(0,0,0,0.12)" }}>
                <p className="jp-hand" style={{ fontSize: 14, color: "#6a5a4a", fontWeight: 700 }}>
                  {new Date(month + "-01").toLocaleDateString("ja-JP", { year: "numeric", month: "long" })}
                  <span style={{ fontSize: 11, color: "#b8a888", marginLeft: 8 }}>{grouped[month].length}件完了</span>
                </p>
              </div>
            </div>

            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, background: "#f8f2e4", borderRadius: 2, transform: "rotate(-0.3deg)" }} />
              <div style={{ position: "relative", background: "#fffef5", border: "1px solid #ddd5c0", borderRadius: 2, padding: "8px 16px 12px 20px", boxShadow: "2px 3px 8px rgba(0,0,0,0.1)" }}>
                {grouped[month].map(t => (
                  <div key={t.id} style={{ paddingBottom: 8, marginBottom: 8, borderBottom: "1px dashed #e8e0d0" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 14 }}>✅</span>
                      <p className="jp-hand" style={{ flex: 1, fontSize: 15, color: "#6a5a4a", textDecoration: "line-through" }}>{t.label}</p>
                      <p className="jp-hand" style={{ fontSize: 11, color: "#b8a888", flexShrink: 0 }}>{formatDate(t.completedAt)}</p>
                    </div>
                    {(t.subtasks || []).length > 0 && (
                      <div style={{ marginLeft: 22, marginTop: 4 }}>
                        {t.subtasks.map(s => (
                          <div key={s.id}>
                            <p className="jp-hand" style={{ fontSize: 13, color: "#b8a888", lineHeight: 1.8, display: "flex", justifyContent: "space-between" }}>
                              <span>{s.done ? "☑" : "□"} {s.label}</span>
                              {s.completedAt && <span style={{ fontSize: 11 }}>{formatDate(s.completedAt)}</span>}
                            </p>
                            {s.memo && <p className="jp-hand" style={{ fontSize: 12, color: "#c0b8a8", marginLeft: 16 }}>📝 {s.memo}</p>}
                          </div>
                        ))}
                      </div>
                    )}
                    {t.memo && (
                      <p className="jp-hand" style={{ fontSize: 12, color: "#b8a888", marginLeft: 22, marginTop: 2 }}>📝 {t.memo}</p>
                    )}
                    {/* 戻すボタン */}
                    <button onClick={() => onRestore(t.id)} style={{
                      marginTop: 8, marginLeft: 22,
                      background: "transparent", border: "1px dashed #c8b898",
                      borderRadius: 20, padding: "3px 10px",
                      fontSize: 11, color: "#b8a888", cursor: "pointer",
                      fontFamily: "'Zen Kurenaido', sans-serif",
                    }}>↩ 未完了に戻す</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [archived, setArchived] = useState([]);
  const [newLabel, setNewLabel] = useState("");
  const [copied, setCopied] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [showArchive, setShowArchive] = useState(false);
  const [category, setCategory] = useState("すべて");

  const activeTasks = tasks.filter(t => !t.done);
  const doneTasks = tasks.filter(t => t.done);
  const done = doneTasks.length;
  const total = tasks.length;
  const status = getStatus(done, total);
  const lineHeight = 36;

  const [fadingIds, setFadingIds] = useState([]);

  // チェックをつけると完了日を記録してアーカイブへ
  const toggle = (id) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    if (!task.done) {
      // チェックを入れてfadingに追加→800ms後にアーカイブへ
      setFadingIds(p => [...p, id]);
      setTimeout(() => {
        const completed = { ...task, done: true, completedAt: new Date().toISOString() };
        setArchived(p => [...p, completed]);
        setTasks(p => p.filter(t => t.id !== id));
        setFadingIds(p => p.filter(fid => fid !== id));
      }, 1500);
    } else {
      setTasks(p => p.map(t => t.id === id ? { ...t, done: false } : t));
    }
  };

  const remove = (id) => setTasks(p => p.filter(t => t.id !== id));
  const restore = (id) => {
    const task = archived.find(t => t.id === id);
    if (!task) return;
    const { completedAt, ...rest } = task;
    setTasks(p => [...p, { ...rest, done: false }]);
    setArchived(p => p.filter(t => t.id !== id));
  };
  const update = (updated) => setTasks(p => p.map(t => t.id === updated.id ? updated : t));

  const addCustom = () => {
    if (!newLabel.trim()) return;
    setTasks(p => [...p, { id: Date.now(), label: newLabel.trim(), done: false, subtasks: [], memo: "" }]);
    setNewLabel("");
  };

  const addFromTemplate = (tpl) => {
    if (tasks.find(t => t.label === tpl.label)) return;
    setTasks(p => [...p, { id: Date.now(), label: tpl.label, done: false, subtasks: [], memo: "", advice: tpl.advice || "" }]);
  };

  const [shareText, setShareText] = useState("");

  const copy = () => {
    const lines = [
      "📬 今月の書類・手続き",
      "",
      ...tasks.map(t => `□ ${t.label}`),
      "",
      "#書類やることリスト",
    ].join("\n");
    setShareText(lines);
  };

  const filtered = category === "すべて" ? TEMPLATES : TEMPLATES.filter(t => t.category === category);

  return (
    <div style={{ minHeight: "100vh", background: "#e8e0d0", fontFamily: "'Hiragino Maru Gothic Pro', sans-serif", padding: "32px 16px 60px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Hachi+Maru+Pop&family=Zen+Kurenaido&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes up { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideDown { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }
        .jp-hand { font-family: 'Zen Kurenaido', 'Hiragino Maru Gothic Pro', sans-serif !important; }
        .jp-pop { font-family: 'Hachi Maru Pop', 'Hiragino Maru Gothic Pro', sans-serif !important; }
        input:focus, textarea:focus { outline: none; }
      `}</style>

      <div style={{ maxWidth: 400, margin: "0 auto" }}>

        {/* タイトル */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, animation: "up 0.5s ease" }}>
          <p className="jp-pop" style={{ fontSize: 20, color: "#6a5a4a", fontWeight: 400, transform: "rotate(-0.5deg)" }}>
            くらしのメモ ✏️
          </p>
          <button onClick={() => setShowArchive(true)} style={{
            background: "#fffef5", border: "1px solid #d8c8a8", borderRadius: 20,
            padding: "5px 12px", fontSize: 12, color: "#6a5a4a",
            cursor: "pointer", fontFamily: "'Zen Kurenaido', sans-serif",
            display: "flex", alignItems: "center", gap: 4,
          }}>
            📚 完了済み {archived.length > 0 && `(${archived.length})`}
          </button>
        </div>

        {/* ノートカード */}
        <div style={{ position: "relative", animation: "up 0.5s ease 0.1s both", marginBottom: 16 }}>
          <div style={{ position: "absolute", inset: 0, background: "#f5edd8", borderRadius: 2, transform: "rotate(1.5deg) translate(3px, 3px)", boxShadow: "2px 3px 8px rgba(0,0,0,0.15)" }} />
          <div style={{ position: "absolute", inset: 0, background: "#f8f2e4", borderRadius: 2, transform: "rotate(-0.8deg) translate(-2px, 2px)", boxShadow: "2px 3px 8px rgba(0,0,0,0.1)" }} />

          <div style={{ position: "relative", background: "#fffef5", borderRadius: 2, overflow: "hidden", boxShadow: "3px 5px 20px rgba(0,0,0,0.18)", border: "1px solid #ddd5c0" }}>
            <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
              {Array.from({ length: 30 }).map((_, i) => (
                <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 78 + i * lineHeight, height: 1, background: "#b8c8d840" }} />
              ))}
            </div>
            {[60, 200, 340].map((top, i) => (
              <div key={i} style={{ position: "absolute", left: 10, top, width: 14, height: 14, borderRadius: "50%", background: "#e8e0d0", border: "1px solid #d0c8b8", pointerEvents: "none" }} />
            ))}

            {/* ヘッダー */}
            <div style={{ padding: "14px 16px 10px 32px", borderBottom: "2px solid #d8c8a840", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ flex: 1 }}>
                {total === 0 ? (
                  <p className="jp-hand" style={{ fontSize: 16, color: "#b8a888" }}>下のボタンから書類を追加してね</p>
                ) : (
                  <p className="jp-hand" style={{ fontSize: 14, color: "#9a8a78" }}>
                    やること <span style={{ fontSize: 18, color: "#6a5a4a", fontWeight: 700 }}>{total}件</span>
                  </p>
                )}
              </div>
              {total > 0 && (() => {
                // タスク数で表情が変わる
                const face = total >= 8
                  ? { eyes: "😵", mouth: "m6,13 q6,2 12,0", sweat: true, color: "#c04060", cheek: false }   // 泡食ってる
                  : total >= 5
                  ? { eyes: "😅", mouth: "m6,13 q6,1 12,0", sweat: true, color: "#c07040", cheek: false }   // 焦り
                  : total >= 3
                  ? { eyes: "🙁", mouth: "m6,13 q6,-2 12,0", sweat: false, color: "#7a6a4a", cheek: false }  // 困り顔
                  : { eyes: "🙂", mouth: "m6,12 q6,3 12,0", sweat: false, color: "#4a7a5a", cheek: true };   // 余裕

                return (
                  <div style={{ flexShrink: 0, transform: "rotate(5deg)", marginTop: 4 }}>
                    <svg width="52" height="52" viewBox="0 0 52 52">
                      {/* 顔の輪郭 */}
                      <circle cx="26" cy="26" r="22" fill="#fffef5" stroke={face.color} strokeWidth="2.5" strokeDasharray="4 2" />
                      {/* ほっぺ */}
                      {face.cheek && <>
                        <ellipse cx="14" cy="30" rx="5" ry="3" fill="#f0a0a060" />
                        <ellipse cx="38" cy="30" rx="5" ry="3" fill="#f0a0a060" />
                      </>}
                      {/* 目（左右） */}
                      {total >= 8 ? <>
                        {/* ×目 */}
                        <line x1="14" y1="18" x2="20" y2="24" stroke={face.color} strokeWidth="2.5" strokeLinecap="round" />
                        <line x1="20" y1="18" x2="14" y2="24" stroke={face.color} strokeWidth="2.5" strokeLinecap="round" />
                        <line x1="32" y1="18" x2="38" y2="24" stroke={face.color} strokeWidth="2.5" strokeLinecap="round" />
                        <line x1="38" y1="18" x2="32" y2="24" stroke={face.color} strokeWidth="2.5" strokeLinecap="round" />
                      </> : total >= 5 ? <>
                        {/* 困り目（タレ目） */}
                        <ellipse cx="17" cy="22" rx="3.5" ry="3" fill={face.color} />
                        <ellipse cx="35" cy="22" rx="3.5" ry="3" fill={face.color} />
                        <line x1="13" y1="19" x2="21" y2="21" stroke={face.color} strokeWidth="1.5" strokeLinecap="round" />
                        <line x1="31" y1="21" x2="39" y2="19" stroke={face.color} strokeWidth="1.5" strokeLinecap="round" />
                      </> : <>
                        {/* 普通の目 */}
                        <ellipse cx="17" cy="22" rx="3" ry="3.5" fill={face.color} />
                        <ellipse cx="35" cy="22" rx="3" ry="3.5" fill={face.color} />
                        {total < 3 && <>
                          {/* ハイライト */}
                          <circle cx="18.5" cy="20.5" r="1" fill="#fffef5" />
                          <circle cx="36.5" cy="20.5" r="1" fill="#fffef5" />
                        </>}
                      </>}
                      {/* 口 */}
                      {total >= 8
                        ? <path d="M14,36 q12,-4 24,0" stroke={face.color} strokeWidth="2" fill="none" strokeLinecap="round" />
                        : total >= 3
                        ? <path d="M14,34 q12,4 24,0" stroke={face.color} strokeWidth="2" fill="none" strokeLinecap="round" />
                        : <path d="M14,33 q12,6 24,0" stroke={face.color} strokeWidth="2.5" fill="none" strokeLinecap="round" />
                      }
                      {/* 汗 */}
                      {face.sweat && <>
                        <ellipse cx="40" cy="12" rx="3" ry="5" fill="#a0c0e0" transform="rotate(20 40 12)" opacity="0.7" />
                        <ellipse cx="44" cy="8" rx="2" ry="3.5" fill="#a0c0e0" transform="rotate(20 44 8)" opacity="0.5" />
                      </>}
                    </svg>
                  </div>
                );
              })()}
            </div>

            {/* アクティブなタスク */}
            <div style={{ padding: "0 12px 16px 32px" }}>
              {tasks.map(t => (
                <div key={t.id} style={{
                  opacity: fadingIds.includes(t.id) ? 0 : 1,
                  transition: "opacity 1.4s ease",
                }}>
                  <TaskRow task={t} status={status}
                    onToggle={() => toggle(t.id)}
                    onRemove={() => remove(t.id)}
                    onUpdate={update}
                    fading={fadingIds.includes(t.id)}
                  />
                </div>
              ))}
              {total > 0 && (
                <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between" }}>
                  <p className="jp-hand" style={{ fontSize: 11, color: "#b8a888", transform: "rotate(-1.5deg)", display: "inline-block" }}>
                    {new Date().toLocaleDateString("ja-JP", { year: "numeric", month: "short", day: "numeric" })}
                  </p>
                  <p className="jp-hand" style={{ fontSize: 11, color: "#c0b090", transform: "rotate(1deg)", display: "inline-block" }}>#書類やることリスト</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* テンプレート */}
        <button onClick={() => setShowTemplates(!showTemplates)} style={{
          width: "100%", padding: "12px",
          background: showTemplates ? "#d8c8a8" : "#fffef5",
          border: "1.5px solid #d8c8a8", borderRadius: 8,
          fontSize: 14, fontWeight: 700, color: "#6a5a4a",
          cursor: "pointer", marginBottom: 8,
          fontFamily: "'Zen Kurenaido', sans-serif", transition: "all 0.2s",
        }}>
          {showTemplates ? "▲ 閉じる" : "＋ テンプレートから追加"}
        </button>

        {showTemplates && (
          <div style={{ background: "#fffef5", border: "1.5px solid #d8c8a8", borderRadius: 8, padding: "12px", marginBottom: 8, animation: "slideDown 0.2s ease" }}>
            <div style={{ display: "flex", gap: 6, marginBottom: 12, overflowX: "auto", paddingBottom: 4 }}>
              {CATEGORIES.map(c => (
                <button key={c} onClick={() => setCategory(c)} style={{
                  padding: "4px 10px", borderRadius: 20, border: "none",
                  background: category === c ? "#c8a870" : "#e8e0d0",
                  color: category === c ? "#fff" : "#6a5a4a",
                  fontSize: 11, fontWeight: 700, cursor: "pointer",
                  whiteSpace: "nowrap", fontFamily: "'Zen Kurenaido', sans-serif",
                }}>{c}</button>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {filtered.map((tpl, i) => {
                const added = tasks.some(t => t.label === tpl.label);
                return (
                  <button key={i} onClick={() => addFromTemplate(tpl)} disabled={added} style={{
                    background: added ? "#e8e0d0" : "#f5ede0",
                    border: "1px solid #d8c8a8", borderRadius: 20,
                    padding: "5px 12px", fontSize: 12,
                    color: added ? "#b8a888" : "#3a2a1a",
                    cursor: added ? "default" : "pointer",
                    opacity: added ? 0.5 : 1,
                    fontFamily: "'Zen Kurenaido', sans-serif",
                  }}>
                    {tpl.icon} {tpl.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 自由入力 */}
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          <input value={newLabel} onChange={e => setNewLabel(e.target.value)}
            onKeyDown={e => e.key === "Enter" && !e.nativeEvent.isComposing && addCustom()}
            placeholder="書類・手続きを自由に追加..."
            style={{ flex: 1, border: "1.5px solid #d8c8a8", borderRadius: 8, padding: "10px 12px", fontSize: 14, color: "#3a2a1a", background: "#fffef5", fontFamily: "'Zen Kurenaido', sans-serif" }} />
          <button onClick={addCustom} style={{ background: "#c8a870", border: "none", borderRadius: 8, padding: "10px 16px", color: "#fff", fontWeight: 900, fontSize: 14, cursor: "pointer", fontFamily: "'Zen Kurenaido', sans-serif" }}>追加</button>
        </div>

        {/* シェアボタン */}
        {total > 0 && (
          <>
            <button onClick={copy} style={{
              width: "100%", padding: "15px",
              background: "#c8a870",
              border: "none", borderRadius: 8, fontSize: 16, fontWeight: 900, color: "#fff",
              cursor: "pointer",
              boxShadow: "0 3px 12px rgba(200,168,112,0.4)",
              fontFamily: "'Zen Kurenaido', sans-serif", transform: "rotate(-0.3deg)",
            }}>
              📋 テキストをコピーしてシェア
            </button>
            <p className="jp-hand" style={{ textAlign: "center", color: "#b8a888", fontSize: 12, marginTop: 10 }}>
              X・LINEに貼り付けるだけでOK
            </p>
          </>
        )}
      </div>

      {/* シェアモーダル */}
      {shareText && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div style={{ background: "#fffef5", borderRadius: 12, padding: 24, width: "100%", maxWidth: 400, boxShadow: "0 8px 32px rgba(0,0,0,0.2)" }}>
            <p className="jp-hand" style={{ fontSize: 14, color: "#6a5a4a", fontWeight: 700, marginBottom: 12 }}>📋 テキストをコピーしてシェア</p>
            <p className="jp-hand" style={{ fontSize: 11, color: "#b8a888", marginBottom: 8 }}>以下を全選択してコピーしてください</p>
            <textarea
              readOnly
              value={shareText}
              onFocus={e => e.target.select()}
              rows={tasks.length + 4}
              style={{
                width: "100%", border: "1.5px solid #d8c8a8", borderRadius: 8,
                padding: "10px 12px", fontSize: 13, color: "#3a2a1a",
                background: "#f5f0e8", fontFamily: "'Zen Kurenaido', sans-serif",
                lineHeight: 1.8, resize: "none", boxSizing: "border-box",
              }}
            />
            <button onClick={() => setShareText("")} style={{
              width: "100%", marginTop: 12, padding: "12px",
              background: "#c8a870", border: "none", borderRadius: 8,
              fontSize: 14, fontWeight: 900, color: "#fff",
              cursor: "pointer", fontFamily: "'Zen Kurenaido', sans-serif",
            }}>閉じる</button>
          </div>
        </div>
      )}

      {showArchive && <Archive archived={archived} tasks={tasks} onClose={() => setShowArchive(false)} onRestore={restore} />}
    </div>
  );
}
