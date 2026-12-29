# 双模　`def.bimodule`
双模
layer 10 · 定义 · 模的张量积与标量限制 · 同调代数
[在星图里打开](../#n=def.bimodule)　·　[节点索引](../index.md)

设 $R,S$ 为含幺环。$(R,S)$-双模是同一个阿贝尔群 $M$ 上以 $R$ 为标量环的含幺左模结构及以 $S$ 为标量环的含幺右模结构，使得
$$(rm)s=r(ms)\qquad(r\in R,m\in M,s\in S).$$
双模同态是同时保持左右作用的模同态。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.bimodule.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.bimodule.3.md)

refs: Claudia Menini, Module Theory (2014–2015), §6.2, Definition 6.17, p. 78; Definition 6.24, p. 80, https://docente.unife.it/claudia.menini/dispense/module-theory/algebrasup12-11-2014.pdf/at_download/file

## 说明
环自身的左右乘法给出正则双模。左 $R$-模有整数倍运算，因而是 $(R,\mathbb Z)$-双模。若 $R$ 交换，可令 $mr=rm$，但一般双模不要求两作用相同。Hom 上的作用见 `prop.hom-bimodule-source-action` 与 `prop.hom-bimodule-target-action`。

引用：`def.bimodule`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
