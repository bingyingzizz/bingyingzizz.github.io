# 像的满分解与测试态射拉回
`imp.abelian-exact-local-lift` · 推出 · strong 边 · 根 `../`

`def.exact-sequence` 一般正合列 + `prop.image-kernel-cokernel` 像就是余核的核 + `def.kernel-cokernel` 核与余核 + `def.fibered-product` 纤维积 / 纤维余积 + `def.mono` 单态射与满态射 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 → `prop.abelian-exact-local-lift` 正合的泛元提升判据

令 $i:K\hookrightarrow Y$ 为 $v$ 的核。正合时 $u$ 的像就是 $K$；由像与余像的典范同构，$u=ip$，其中 $p:X\twoheadrightarrow K$。任取 $t:T\to Y$ 满足 $vt=0$，由核的泛性质唯一写作 $t=i\bar t$，其中 $\bar t:T\to K$。取拉回 $T'=X\times_K T$，其投影分别记为 $x:T'\to X$、$e:T'\to T$。由阿贝尔范畴的满态射拉回稳定性，$e$ 满，而且
$$u x=i p x=i\bar t e=t e.$$

> 续见 proofs/imp.abelian-exact-local-lift.2.md
