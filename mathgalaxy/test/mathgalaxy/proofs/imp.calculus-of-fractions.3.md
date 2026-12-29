# 右分式演算的三条条件 $\implies$ 单屋顶分式给出局部化
`imp.calculus-of-fractions` · 推出 · strong 边 · 根 `../`

`def.localization` 范畴的局部化 + `def.right-calculus-of-fractions` 右分式演算 → `prop.calculus-of-fractions` 分式演算下的局部化

**复合。** 给定 $(s,f):X\leftarrow A\to Y$ 与 $(t,g):Y\leftarrow B\to Z$。称 $(C,m,f')$ 为**可容许方块**，若 $m:C\to A$、$f':C\to B$ 满足 $fm=tf'$ 且 $sm\in W$。Ore 条件保证它存在（$m\in W$）。定义复合为 $[sm,gf']$。
- *与方块无关*：两个可容许方块 $(C_i,m_i,f_i)$。由公共加细与消去，存在 $e_i:E\to C_i$ 使 $m_1e_1=m_2e_2=:m$ 且 $sm\in W$。于是 $tf_1e_1=fm=tf_2e_2$，消去条件给出 $l\in W$ 使 $f_1e_1l=f_2e_2l$，且 $sml\in W$。两个复合都等价于 $(sml,gf_1e_1l)$。
- *与第一个代表无关*：设 $sa\in W$，$(sa,fa)$ 与 $(t,g)$ 的可容许方块 $(C,m,f')$ 给出 $(s,f)$ 与 $(t,g)$ 的可容许方块 $(C,am,f')$，复合相同。
- *与第二个代表无关*：设 $tb\in W$，$(s,f)$ 与 $(tb,gb)$ 的可容许方

> 续见 proofs/imp.calculus-of-fractions.4.md
