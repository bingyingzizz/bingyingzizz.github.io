# 像的满分解与测试态射拉回
`imp.abelian-exact-local-lift` · 推出 · strong 边 · 根 `../`

`def.exact-sequence` 一般正合列 + `prop.image-kernel-cokernel` 像就是余核的核 + `def.kernel-cokernel` 核与余核 + `def.fibered-product` 纤维积 / 纤维余积 + `def.mono` 单态射与满态射 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 → `prop.abelian-exact-local-lift` 正合的泛元提升判据

反过来，将条件用于测试态射 $t=i$。得到满态射 $e:T'\to K$ 与 $x:T'\to X$ 使 $u x=i e$。记 $c:Y\to\operatorname{coker}u$ 为余核箭头，则 $ci e=cux=0$。消去满态射 $e$ 得 $ci=0$，所以 $i$ 经 $\ker c=\operatorname{im}u$ 分解。由 $vu=0$ 反向已有 $\operatorname{im}u\subseteq K$。两个子对象相互包含即相同，因而 $\operatorname{im}u=\ker v$，在 $Y$ 处正合。
