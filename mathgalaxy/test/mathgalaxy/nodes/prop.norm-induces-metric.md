# 范数诱导的距离　`prop.norm-induces-metric`
范数诱导的距离与平移不变、绝对齐次的距离
layer 23 · 命题 · 赋范空间与有界算子 · 泛函分析
[在星图里打开](../#n=prop.norm-induces-metric)　·　[节点索引](../index.md)

设 $E$ 是实或复赋范空间，令 $d(x,y)=\|x-y\|$。这是一个平移不变且绝对齐次的距离，即
$$d(x+z,y+z)=d(x,y),\qquad d(\lambda x,\lambda y)=|\lambda|d(x,y).$$
它的开球、闭球都是凸集。

反之，实或复向量空间上的距离只要平移不变且绝对齐次，便由唯一的范数 $\|x\|=d(x,0)$ 诱导。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.norm-induces-metric.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.norm-induces-metric.4.md)

refs: W. Rudin, Functional Analysis, 2nd ed., §1.2, p. 4（范数诱导距离，逆向与球的凸性直接证明）

## 说明
球的凸性是结论，无须加在反向条件里。例如实线上 $d(x,y)=\min\{|x-y|,1\}$ 平移不变，各球也是凸集，却有 $d(2,0)=1\ne2d(1,0)$，因此不来自范数。

引用：`prop.norm-induces-metric`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
