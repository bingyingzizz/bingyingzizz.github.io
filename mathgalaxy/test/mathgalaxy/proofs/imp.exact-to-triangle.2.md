# 由映射锥构造比较态射
`imp.exact-to-triangle` · 推出 · strong 边 · 根 `../`

`def.mapping-cone` 映射锥 + `def.distinguished-triangle` 导出三角 + `def.derived-category` 导出范畴 + `def.quasi-iso` 拟同构 + `prop.homotopy-equivalence-cone` 同伦等价的锥判据 + `prop.contractible-complex-acyclic` 可缩蕴含零调 + `thm.long-exact` 长正合列 → `prop.exact-to-triangle` 正合列给出导出三角

将 `thm.long-exact` 用于 $0\to\ker\varphi\to M(f)\xrightarrow{\varphi}M^\bullet\to0$，在每个次数得到
$$0\longrightarrow H^n(M(f))\xrightarrow{H^n(\varphi)}H^n(M^\bullet)\longrightarrow0.$$
所以按 `def.quasi-iso`，$\varphi$ 是拟同构。这里用的是蛇引理已证明的普通上同调长正合列。

由 `def.derived-category`，在导出范畴中 $\varphi$ 可逆，将 `def.distinguished-triangle` 的锥三角的第三项用它替换，最后一箭头取锥投影复合 $\varphi^{-1}$，即得所述导出三角。
