const allPublications = [
  {
    "heading": "Generative AI simulation for High-resolution Climate Scenario Projections",
    "items": [
      "Huang, Y.*, Bathiany, S., Yang, S., Hess, P., Aich, M., and Boers, N. (2026). Flexible generation of daily Earth system model projections across radiative forcing scenarios. arXiv preprint; under review in PNAS. arXiv:2607.21382",
      "Huang, Y.*, Yang, S., Bathiany, S., Aich, M., Hess, P., and Boers, N. (2026). Generative modelling for multivariate spatio-temporal downscaling of monthly climate fields. Manuscript under review. arXiv:2610.19885",
      "Aich, M., Bathiany, S., Hess, P., Huang, Y., and Boers, N. (2026). Generating realistic global precipitation fields from modelled atmospheric circulation. Climate Dynamics, 64(8), Article 365. 10.1007/s00382-026-08239-4",
      "Aich, M., Hess, P., Pan, B., Bathiany, S., Huang, Y., and Boers, N. (2026). Conditional diffusion models for downscaling and bias correction of Earth system model precipitation. Geoscientific Model Development, 19(4), 1791-1808. 10.5194/gmd-19-1791-2026",
      "Hess, P., Gelbrecht, M., Schötz, C., Aich, M., Huang, Y., Yang, S., and Boers, N. (2025). Generating time-consistent dynamics with discriminator-guided image diffusion models. arXiv preprint; under review in Journal of Machine Learning. arXiv:2505.09089"
    ]
  },
  {
    "heading": "Predicting Climate-Subsystems Tipping Points and Abrupt Changes",
    "items": [
      "Ben, M., Kuettel, J., Huang, Y., Zhang, W., Morr, A., Bathiany, S., Swierczek J., Ritchie, P., and Boers, N. (under review). Tipping thresholds can create a false sense of safety. Nature Climate Change.",
      "Zhang#, W., Huang, Y.#*, Nian, D., Shin, Y., Bathiany, S., Ben-Yami, M., Schötz, C., and Boers, N. (in preparation). Learning transferable precursors of tipping transitions across climate model hierarchies. Manuscript in preparation.",
      "Zhang, W., Huang, Y.*, Bathiany, S., Ben-Yami, M., and Boers, N. (in preparation). Probabilistic and rate-dependent tipping boundaries from learned forcing-response dynamics. Manuscript in preparation.",
      "Zhang, W., Huang, Y.*, Bathiany, S., Shin, Y., Ben-Yami, M., and Boers, N. (2026). Probabilistic anticipation of AMOC transitions under critical forcing magnitudes and rates via deep learning. Chaos, Solitons & Fractals, 209, 118374. 10.1016/j.chaos.2026.118374",
      "Franzke, C. L. E., Lee, S., Huang, Y., and Satpathy, S. (2026). Forced response and internal variability changes in the hydrological cycle and general circulation in a hot world beyond 2100 in the Community Earth System Model. Environmental Research Letters, 21(1), 014026. 10.1088/1748-9326/ae2f73",
      "Huang, Y.*, Bathiany, S., Ashwin, P., and Boers, N. (2024). Deep learning for predicting rate-induced tipping. Nature Machine Intelligence, 6(12), 1556-1565. 10.1038/s42256-024-00937-0",
      "Huang, Y., Fu, Z., and Franzke, C. L. E. (2021). A secular shift of the Madden-Julian Oscillation and its relation to western Pacific Ocean warming. Geophysical Research Letters, 48(20), e2021GL095400. 10.1029/2021GL095400"
    ]
  },
  {
    "heading": "Causal Precursors and Predictability of Extreme Events",
    "items": [
      "Yu, S., Huang, Y.*, Boers, N., Nain, D., Wang, Y., and Fu, Z. Divergent event-scale causal links in regional extreme events. Accepted by npj Climate and Atmospheric Science",
      "Wang, Y., Huang, Y.*, Coumou, D., Fu, Z., and Boers, N. (under review, 2nd round). Distinct causal modes amplify concurrent heatwaves across two key Eurasian breadbaskets. Communications Earth & Environment.",
      "Yu, S., Huang, Y., and Fu, Z. (2025). Detecting extreme event-driven causality. Chaos, Solitons & Fractals, 200, 117138. 10.1016/j.chaos.2025.117138",
      "Wang, M.#, Huang, Y.#*, Franzke, C. L. E., Yuan, N., Fu, Z., and Boers, N. (2025). Evidence for preferred propagating terrestrial heatwave pathways due to Rossby wave activity. Nature Communications, 16, 4742. 10.1038/s41467-025-60104-w",
      "Li, K., Huang, Y., Liu, K., Wang, M., Cai, F., Zhang, J., and Boers, N. (2024). Key propagation pathways of extreme precipitation events revealed by climate networks. npj Climate and Atmospheric Science, 7, 165. 10.1038/s41612-024-00701-6",
      "Huang, Y. and Fu, Z. (2023). Estimating prediction horizon of reservoir computer on L63 system when observed variables are incomplete. Journal of Physics: Complexity, 4(2), 025010. 10.1088/2632-072X/acd21c",
      "Guo, Y., Huang, Y., and Fu, Z. (2023). What causes compound humidity-heat extremes to have different coupling strengths over the mid-lower reaches of the Yangtze River? Climate Dynamics, 60(11-12), 4099-4109. 10.1007/s00382-022-06532-6",
      "Huang, Y., Shi, M., and Fu, Z. (2022). A dynamical systems perspective to characterize the El Niño diversity in spatiotemporal patterns. Frontiers in Physics, 10, 919951. 10.3389/fphy.2022.919951",
      "Huang, Y., Yuan, N., Shi, M., Lu, Z., and Fu, Z. (2022). On the air-sea couplings over the tropical Pacific: An instantaneous coupling index using dynamical systems metrics. Geophysical Research Letters, 49(2), e2021GL097049. 10.1029/2021GL097049",
      "Zhang, H., Yuan, N., Ma, Z., and Huang, Y. (2021). Understanding soil temperature variability at different depths: Effects of surface air temperature, snow cover, and soil memory. Advances in Atmospheric Sciences, 38(3), 493-503. 10.1007/s00376-020-0074-y",
      "Huang, Y., Yang, L., and Fu, Z. (2020). Reconstructing coupled time series in climate systems using three kinds of machine-learning methods. Earth System Dynamics, 11(3), 835-853. 10.5194/esd-11-835-2020",
      "Huang, Y., Franzke, C. L. E., Yuan, N., and Fu, Z. (2020). Systematic identification of causal relations in high-dimensional chaotic systems: Application to stratosphere-troposphere coupling. Climate Dynamics, 55(9-10), 2469-2481. 10.1007/s00382-020-05394-0",
      "Huang, Y., Fu, Z., and Franzke, C. L. E. (2020). Detecting causality from time series in a machine learning framework. Chaos, 30(6), 063116. 10.1063/5.0007670",
      "Huang, Y. and Fu, Z. (2019). Enhanced time series predictability with well-defined structures. Theoretical and Applied Climatology, 138(1-2), 373-385. 10.1007/s00704-019-02836-6"
    ]
  },
  {
    "heading": "Other contribution papers (extreme events, chaotic dynamics, statistical methods development)",
    "items": [
      "Guo, Y., Zuo, Z., Zhang, K., Huang, Y., Bevacqua E., Zscheischler, J., Fu Z., Zhang, H., Chang, M., Huang, F., Fischer, E. (under review, 2nd round) Arid regions exhibit heightened vulnerability to summertime cold-wet compound extremes under amplified land- atmosphere coupling. Nature Communications.",
      "Shi, M., Huang, Y., Fu, Z., Xue, H., Qiu, X., Hao, X., Zhang, X., Yu, H., Xing, X. On the sensitivity of the instantaneous dimension of dynamical systems and its insights on sea surface temperature anomaly field over the tropical Pacific. under review in Nonlinear Processes in Geophysics.",
      "Gong, H., Huang, Y., and Fu, Z. (2024). Estimating predictability limit from processes with characteristic timescale, Part I: AR(1) process. Theoretical and Applied Climatology, 155(6), 4653-4662. 10.1007/s00704-024-04917-7",
      "Shi, M., Huang, Y., and Fu, Z. (2022). Dynamical systems persistence parameter of sea surface temperature and its associations with regional averaged index over the tropical Pacific. International Journal of Climatology, 42(15), 7550-7562. 10.1002/joc.7664",
      "Guo, Y., Huang, Y., and Fu, Z. (2022). Regional compound humidity-heat extremes in the mid-lower reaches of the Yangtze River: A dynamical systems perspective. Environmental Research Letters, 17(6), 064032. 10.1088/1748-9326/ac715f",
      "Nian, D., Huang, Y., and Fu, Z. (2022). Amplitude modulation of relative humidity by wind in Northeast China: The formation of variance annual cycle in relative humidity. Climate Dynamics, 59(3-4), 1133-1142. 10.1007/s00382-022-06175-7",
      "Chai, W., Huang, Y., Yang, L., Quan, H., and Fu, Z. (2022). Evaluation of re-analyses over China based on the temporal asymmetry of daily temperature variability. Theoretical and Applied Climatology, 147(1-2), 753-765. 10.1007/s00704-021-03839-y",
      "Guo, F., Do, V., Cooper, R., Huang, Y., Zhang, P., Ran, J., Zhang, Q., Tian, L., and Fu, Z. (2021). Trends of temperature variability: Which variability and what health implications?. Science of the Total Environment, 768, 144487. 10.1016/j.scitotenv.2020.144487",
      "Li, R., Huang, Y., Xie, F., and Fu, Z. (2021). Discrepancies in surface temperature between NCEP reanalysis data and station observations over China and their implications. Atmospheric and Oceanic Science Letters, 14(1), 100008. 10.1016/j.aosl.2020.100008",
      "Yu, Z., Huang, Y., and Fu, Z. (2020). Nonlinear strength quantifier based on phase correlation. Physica A, 542, 123492. 10.1016/j.physa.2019.123492",
      "Huang, Y., Deng, Q., and Fu, Z. (2019). Could network analysis of horizontal visibility graphs be faithfully used to infer long-term memory properties in real-world time series?. Communications in Nonlinear Science and Numerical Simulation, 79, 104908. 10.1016/j.cnsns.2019.104908",
      "Fu, S.#, Huang, Y.#, Feng, T., Nian, D., and Fu, Z. (2019). Regional contrasting DTR's predictability over China. Physica A, 521, 282- 292. 10.1016/j.physa.2019.01.077",
      "Huang, Y., Sun, P., Zhang, Z., and Jin, C. (2017). Numerical method based on transfer function for eliminating water vapor noise from terahertz spectra. Applied Optics, 56(20), 5698-5704. 10.1364/AO.56.005698",
      "Huang, Y., Sun, P., Zhang, Z., Jin, C., Liu, W., and Wang, W. (2017). Experimental study on terahertz spectrum of lacidipine. Spectroscopy and Spectral Analysis, 37, 2356-2359.",
      "Zhang, Z., Huang, Y., Jin, C., and Sun, P. (2017). Calculation of integral singularities in Kramers-Kronig relations. Journal of Beijing Normal University (Natural Science), 53(3), 272-276."
    ]
  }
];
