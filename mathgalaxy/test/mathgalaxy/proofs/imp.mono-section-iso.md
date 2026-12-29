# 消去一侧以得到另一侧的逆等式
`imp.mono-section-iso` · 推出 · strong 边 · 根 `../`

`def.mono` 单态射与满态射 + `def.section-retraction` 截面与收缩 + `def.isomorphism` 同构 → `prop.mono-section-iso` 单态射有截面当且仅当它是同构

同构可通过复合其逆来左右消去，逆也同时是截面和收缩。反之，若 $f$ 单且 $fg=1_Y$，则 $f(gf)=f=f1_X$，消去 $f$ 即得 $gf=1_X$。若 $f$ 满且 $gf=1_X$，则 $(fg)f=f=1_Yf$，消去 $f$ 得 $fg=1_Y$。
