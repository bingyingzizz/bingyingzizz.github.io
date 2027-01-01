# 由平行四边形法则证明 $B(x,y)=\frac14(\|x+y\|^2-\|x-y\|^2)$ 双线性，再按极化造复内积
`imp.fa-polarization-parallelogram` · 推出 · strong 边 · 根 `../`

`thm.polarization` 极化恒等式 + `def.inner-product` 内积 + `def.norm` 范数 + `lem.archimedean` Archimedes 性质 + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `thm.parallelogram-inner-product` 平行四边形法则

*齐次性与对称性。* $B(-x,y)=-B(x,y)$ 直接由定义；加法性给出整数、有理数倍；由实数的完备有序域性质，有理数在实数中稠密。利用范数的连续性对有理数倍取极限，便知对实数 $t$ 有 $B(tx,y)=tB(x,y)$。$B$ 对称，$B(x,x)=\|x\|^2$。所以实空间上 $\langle x,y\rangle:=B(x,y)$ 是内积，诱导原范数。

> 续见 proofs/imp.fa-polarization-parallelogram.4.md
