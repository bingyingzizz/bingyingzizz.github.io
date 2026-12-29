# 多重线性型　`def.multilinear-form`　·　说明
根 `../`

以实数上的二元函数为例。$f(x,y)=xy$ 分别线性，但 $f(1,1)=1$，而 $f(1,0)+f(0,1)=0$，所以它在 $\mathbb R^2$ 上不满足加法性。反过来，$g(x,y)=x+y$ 在 $\mathbb R^2$ 上线性，但 $g(0,1)=1$，固定 $y=1$ 后不是 $x$ 的线性函数。

多重线性型如何对应于张量积上的线性泛函，见 `prop.multilinear-tensor-dual`。指定有序基后，交错性和规范化如何确定行列式，见 `thm.det-exists-unique`。
