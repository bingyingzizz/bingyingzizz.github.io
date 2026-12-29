# 共轭逐项作用于有限乘积
`imp.group-normal-closure` · 推出 · strong 边 · 根 `../`

`def.group-normal-closure` 群中子集的正规闭包 + `prop.generated-subgroup` 生成子群的最小性与有限积刻画 + `def.normal-subgroup` 正规子群 + `prop.group-basic` 群的基本性质 → `prop.group-normal-closure` 正规闭包的共轭生成刻画

右侧记为 $K$。取 $g=e$ 知 $X\subseteq K$。任意 $h\in G$ 把生成元 $gxg^{-1}$ 共轭到 $(hg)x(hg)^{-1}$。插入 $h^{-1}h$ 可知共轭保乘法，由逆元公式也保取逆。由生成子群的有限积刻画，$hKh^{-1}\subseteq K$。把 $h$ 换成 $h^{-1}$ 再共轭回来得反向包含。故 $K$ 正规。每个含 $X$ 的正规子群都含全部这些共轭，因而含 $K$。所以它们的交恰为 $K$，最小性也给出唯一性。
