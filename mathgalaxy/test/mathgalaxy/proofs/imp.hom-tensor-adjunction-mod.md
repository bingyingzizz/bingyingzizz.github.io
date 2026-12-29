# 将双线性映射写成取值于 Hom 的线性映射
`imp.hom-tensor-adjunction-mod` · 推出 · strong 边 · 根 `../`

`prop.module-tensor-universal` 张量积对双线性映射万有 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `def.adjoint` 伴随函子 → `thm.hom-tensor-adjunction-mod` 张量与内同态的伴随

交换含幺环上，由 `prop.module-tensor-universal`，$f$ 唯一对应双线性映射 $B(m,n)=f(m\otimes n)$。令 $g(m)(n)=B(m,n)$。第二变量线性使 $g(m)$ 属于 $\operatorname{Hom}_R(N,P)$，第一变量线性使 $g$ 线性。反向由 $g$ 逐点求值得到双线性映射，再恢复 $f$。两个对应互逆并逐点保持加法与标量乘法。

对同态 $a:M'\to M$、$b:N'\to N$、$c:P\to P'$，由张量积的双函子性，映射 $c\circ f\circ(a\otimes b)$ 对应于 $m'\mapsto c\circ g(a(m'))\circ b$，因为在 $n'$ 处两者的值同为 $c(f(a(m')\otimes b(n')))$。故同构自然，固定 $N$ 即得伴随。
