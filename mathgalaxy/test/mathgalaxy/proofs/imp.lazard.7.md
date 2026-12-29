# 消去有限关系并构造有向的有限自由模系统
`imp.lazard` · 推出 · strong 边 · 根 `../`

`def.flat-module` 平坦模 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.filtered-category` 滤过范畴 + `prop.filtered-exact` 滤过余极限正合 + `prop.free-flat` 自由模平坦 + `ax.choice` 选择公理 → `thm.lazard` 平坦模的结构定理

**改用有向集。** 从每个对象各一个互不可比的指标出发，逐轮构造偏序及到 $\mathcal C$ 的函子 $D$，保持每个指标的下集有限。每轮对已有指标的每个有限下闭子集 $B$ 和任意有限族约束
$$a:c\to D(i),\quad b:c\to D(j),\qquad i,j\in B$$
添加一个新指标，严格下集为 $B$，同轮新指标互不可比。取 $D|_B$ 的余锥，并要求相应两条从 $c$ 到锥顶的合成相等。用`ax.choice`同时作这些选择。对每组有限约束，先用滤过性合并有限多个对象，再逐个余等化有限条相容条件及约束对应的平行箭头。以锥顶及锥腿定义新指标的像和过渡映射，余锥相容性保证函

> 续见 proofs/imp.lazard.8.md
