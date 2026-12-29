# 核交换保证共轭作用下降到商群
`imp.group-extension-action` · 推出 · strong 边 · 根 `../`

`def.group-extension` 阿贝尔核群扩张 + `def.normal-subgroup` 正规子群 + `def.inner-automorphism` 内自同构 + `def.group-action` 群作用 + `def.group-hom` 群同态 + `def.abelian-group` 阿贝尔群 + `def.centralizer` 中心化子 + `def.central-extension` 中心扩张 → `prop.group-extension-action` 阿贝尔核的共轭作用

由正合性，$i(A)=\ker\pi$ 正规，因此由任一提升 $\tilde g$ 作共轭给出 $i(A)$ 的自同构。任意另一提升是 $\tilde g i(a_0)$；因 $A$ 交换，$i(a_0)$ 在 $i(A)$ 上的共轭为恒等，所以两个提升的共轭在核上相同。单位元可用 $E$ 的单位元提升；$gh$ 可用 $\tilde g\tilde h$ 提升，共轭的复合等于乘积的共轭。借 $i$ 传回 $A$，即得由群自同构给出的左作用。平凡性等价于所有 $e\in E$ 对核中的所有元素共轭不变，亦即核在中心。若扩张等价 $F:E\to E'$，则 $F$ 固定核上的标识且 $F(\tilde g)$ 仍提升 $g$，所以诱

> 续见 proofs/imp.group-extension-action.2.md
