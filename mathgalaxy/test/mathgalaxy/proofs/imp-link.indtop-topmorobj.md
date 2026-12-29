# 对终范畴到小范畴的函子写出左右伴随
`imp-link.indtop-topmorobj` · 推出 · strong 边 · 根 `../`

`thm.induced-topos-morphism` 任意函子诱导拓扑斯态射 + `lem.yoneda` 米田引理 → `prop.topos-morphism-from-object` 对象给出拓扑斯态射

沿 $\mathbf1\to\mathcal C$ 预复合就是取值 $T(X)$，它有左右伴随。由 `lem.yoneda`，从 $E\times h_X$ 到 $T$ 的映射等价于给每个 $e\in E$ 选一个 $T(X)$ 中的元素，得到左伴随。令 $R(Y)=E^{\mathrm{Hom}(X,Y)}$，限制由箭头后复合诱导。给定 $a:T(X)\to E$，将 $t\in T(Y)$ 送到函数 $u\mapsto a(T(u)t)$，得到自然变换 $T\to R$。反向在 $X$ 处取值再代入恒等箭头。自然性保证两构造互逆，故 $R$ 是右伴随。
