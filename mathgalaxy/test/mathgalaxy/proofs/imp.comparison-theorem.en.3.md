# imp.comparison-theorem · implication · draft translation

To construct $\varphi_{n+1}$, it suffices to ensure $e_{n+1}\varphi_{n+1} = \varphi_{n}d_{n+1}$.

Put $\theta := \varphi_{n}d_{n+1} : P_{n+1} \to Q_{n}$ and compute:
$$e_{n}\theta = e_{n}\varphi_{n}d_{n+1} = \varphi_{n-1}d_{n}d_{n+1} = 0,$$
Thus $\operatorname{im}\theta \subseteq \ker e_{n} = \operatorname{im} e_{n+1}$ (by exactness of the target resolution; on the source side, only $d_nd_{n+1}=0$ is used). Corestrict $\theta$ to the image of the target differential, and denote the inclusion of that image by $\iota$. The desired lift gives the following diagram:

> continued in proofs/imp.comparison-theorem.en.4.md
