# 双复形给出谱序列　`prop.bicomplex-spectral`　·　续页（第 2 页）
[在星图里打开](../#n=prop.bicomplex-spectral)　·　第 1 页 [nodes/prop.bicomplex-spectral.md](./prop.bicomplex-spectral.md)

## 陈述（续）
设 $K^{p,q}$ 是阿贝尔范畴中的双复形，水平与竖直微分 $d,d'$ 交换，且 $p<a$ 或 $q<b$ 时 $K^{p,q}=0$。令 $\operatorname{Tot}^nK=\bigoplus_{p+q=n}K^{p,q}$，在 $(p,q)$ 项上取微分 $d+(-1)^p d'$。则总复形的上同调是下面两条谱序列共同的收敛靶。

1. 按列过滤，$p$ 为列号，先取竖直上同调：
$$E_0^{p,q}=K^{p,q},\qquad E_1^{p,q}=H^q(K^{p,\bullet},d'),\qquad E_2^{p,q}=H^p\bigl(E_1^{\bullet,q},d\bigr)\ \Longrightarrow\ H^{p+q}(\operatorname{Tot}K).$$

2. 按行过滤，$p$ 改记行号，先取水平上同调：
$$E_0^{p,q}=K^{q,p},\qquad E_1^{p,q}=H^q(K^{\bullet,p},d),\qquad E_2^{p,q}=H^p\bigl(E_1^{\bullet,q},d'\bigr)\ \Longrightarrow\ H^{p+q}(\operatorname{Tot}K).$$
满足同样有界条件的双复形之间的态射，诱导这两条收敛谱序列的态射。

> 续见 [nodes/prop.bicomplex-spectral.3.md](./prop.bicomplex-spectral.3.md)
