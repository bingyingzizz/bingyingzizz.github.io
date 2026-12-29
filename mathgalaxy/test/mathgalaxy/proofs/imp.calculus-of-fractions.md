# 右分式演算的三条条件 $\implies$ 单屋顶分式给出局部化
`imp.calculus-of-fractions` · 推出 · strong 边 · 根 `../`

`def.localization` 范畴的局部化 + `def.right-calculus-of-fractions` 右分式演算 → `prop.calculus-of-fractions` 分式演算下的局部化

记分式 $(s,f)$：$X\xleftarrow{s}A\xrightarrow{f}Y$，$s\in W$。

**辅助范畴。** $I_X$ 的对象是 $W$ 中指向 $X$ 的态射 $s:A\to X$，态射是 $X$ 上的态射。任给两个对象 $s:A\to X$、$t:B\to X$，Ore 条件给出 $r:C\to A$（$r\in W$）与 $g:C\to B$ 使 $sr=tg$，且 $sr\in W$：二者有公共加细。任给两个平行态射 $a,b:(B,t)\to(A,s)$，有 $sa=sb$（都等于 $t$），消去条件给出 $r\in W$ 使 $ar=br$，且 $tr\in W$。

> 续见 proofs/imp.calculus-of-fractions.2.md
