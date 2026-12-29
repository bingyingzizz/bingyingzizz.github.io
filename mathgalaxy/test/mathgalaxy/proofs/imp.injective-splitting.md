# 延拓恒等映射，反向沿推出取收缩
`imp.injective-splitting` · 推出 · strong 边 · 根 `../`

`def.injective-module` 内射模 + `prop.split-exact-biproduct` 分裂引理 → `prop.injective-splitting` 内射的单射可裂

若 $I$ 内射，对给定单射 $I\hookrightarrow M$ 延拓 $1_I$ 即得收缩。反之，设所有以 $I$ 为源的单射都有收缩。给定单射 $i:A\to B$ 和 $f:A\to I$，构造推出
$$P=(I\oplus B)/\{(f(a),-i(a)):a\in A\}.$$
若 $(x,0)$ 等于某个 $(f(a),-i(a))$，则 $i(a)=0$，由单性得 $a=0$，继而 $x=0$。所以 $I\to P$ 单，由假设取收缩 $r:P\to I$。推出关系说明 $r$ 与 $B\to P$ 的复合延拓 $f$，这就是内射性。条件 2 与 3 等价，因为任一单射可补成其余核的短正合列，`prop.split-exact-biproduct` 说明该列分裂等价于单射端有收缩。

> 内射模可以是真子模，但每次嵌入都使它成为直和项。
