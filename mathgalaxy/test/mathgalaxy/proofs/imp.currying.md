# 逐点求值并用零对象检验反例
`imp.currying` · 推出 · strong 边 · 根 `../`

`def.adjoint` 伴随函子 + `def.category-of-abelian-groups` 阿贝尔群范畴 Ab + `def.category-of-g-sets` G-集范畴 + `prop.forgetful-exactness` 遗忘函子的正合性 → `prop.currying` 函数的柯里化

把 $f$ 送到 $x\mapsto(y\mapsto f(x,y))$，反向把 $g$ 送到 $(x,y)\mapsto g(x)(y)$。两次转换按点取值都还原原映射。在第一变量预合成或在目标后合成都与这两个公式交换，所以双射自然。

由 `prop.forgetful-exactness` 的逐点构造，两个 $G$-集的积带对角作用。函数集上的公式给出作用，因为 $1$ 保持每个函数，且 $(g\cdot(h\cdot u))(y)=gh\cdot u((gh)^{-1}\cdot y)$。若 $v(x)(y)=f(x,y)$，则 $v(gx)=g\cdot v(x)$ 等价于 $f(gx,y)=g\cdot f(x,g^{-1}y)$。把 $y$ 换成 $gy$，恰得 $f$ 的等变条件。因此原双射限制为等变态射间的自然双射。

> 续见 proofs/imp.currying.2.md
