using UnityEngine;
using System.Collections.Generic;
using UnityEngine.SceneManagement;

namespace Visual2D
{
    /// <summary>
    /// Manager class that handles the overall 2D visual design workflow
    /// </summary>
    public class Visual2DManager : MonoBehaviour
    {
        public static Visual2DManager Instance { get; private set; }
        
        [Header("Design Session")]
        public bool isDesigning = true;
        public string currentLevelName = "Untitled Level";
        
        [Header("Element Management")]
        public List<GameObject> placedElements = new List<GameObject>();
        public List<Visual2DElement> registeredElements = new List<Visual2DElement>();
        
        [Header("Design Settings")]
        public float gridSize = 1.0f;
        public bool snapToGrid = true;
        public bool showDesignGizmos = true;
        
        [Header("Visual Settings")]
        public Color gridColor = new Color(1f, 1f, 1f, 0.2f);
        public Color elementHighlightColor = Color.yellow;
        
        private Camera designCamera;
        private GameObject selection;
        
        private void Awake()
        {
            if (Instance == null)
            {
                Instance = this;
                DontDestroyOnLoad(gameObject);
            }
            else
            {
                Destroy(gameObject);
                return;
            }
        }
        
        private void Start()
        {
            designCamera = Camera.main;
            SceneManager.sceneLoaded += OnSceneLoaded;
        }
        
        private void OnDestroy()
        {
            SceneManager.sceneLoaded -= OnSceneLoaded;
        }
        
        private void OnSceneLoaded(Scene scene, LoadSceneMode mode)
        {
            // Register existing Visual2DElements in the scene
            RegisterAllElementsInScene();
        }
        
        public void RegisterElement(Visual2DElement element)
        {
            if (!registeredElements.Contains(element))
            {
                registeredElements.Add(element);
            }
        }
        
        public void UnregisterElement(Visual2DElement element)
        {
            registeredElements.Remove(element);
        }
        
        public void RegisterPlacedObject(GameObject obj)
        {
            if (!placedElements.Contains(obj))
            {
                placedElements.Add(obj);
            }
        }
        
        public void UnregisterPlacedObject(GameObject obj)
        {
            placedElements.Remove(obj);
        }
        
        public void RegisterAllElementsInScene()
        {
            Visual2DElement[] elements = FindObjectsOfType<Visual2DElement>();
            registeredElements.Clear();
            
            foreach (Visual2DElement element in elements)
            {
                registeredElements.Add(element);
            }
        }
        
        public void ToggleDesignMode()
        {
            isDesigning = !isDesigning;
        }
        
        public void SnapAllElementsToGrid()
        {
            foreach (Visual2DElement element in registeredElements)
            {
                if (element != null && element.isSnappedToGrid)
                {
                    element.SnapToGrid(gridSize);
                }
            }
        }
        
        public void ClearAllElements()
        {
            // Remove all placed elements
            for (int i = placedElements.Count - 1; i >= 0; i--)
            {
                if (placedElements[i] != null)
                {
                    DestroyImmediate(placedElements[i]);
                }
            }
            placedElements.Clear();
            
            // Clear registered elements
            registeredElements.Clear();
        }
        
        public void SaveDesign()
        {
            // In a real implementation, this would save the design to a file
            Debug.Log($"Saving design: {currentLevelName}");
            
            // For now, just log the placed elements
            foreach (GameObject element in placedElements)
            {
                if (element != null)
                {
                    Debug.Log($"Placed: {element.name} at {element.transform.position}");
                }
            }
        }
        
        public void LoadDesign(string levelName)
        {
            // In a real implementation, this would load a design from a file
            Debug.Log($"Loading design: {levelName}");
            currentLevelName = levelName;
        }
        
        private void OnValidate()
        {
            gridSize = Mathf.Max(0.1f, gridSize);
        }
        
        private void OnDrawGizmos()
        {
            if (isDesigning && showDesignGizmos)
            {
                DrawDesignGizmos();
            }
        }
        
        private void DrawDesignGizmos()
        {
            // Draw grid
            Gizmos.color = gridColor;
            
            Vector3 center = Vector3.zero;
            for (float x = -20; x <= 20; x += gridSize)
            {
                Gizmos.DrawLine(new Vector3(x, -20, 0), new Vector3(x, 20, 0));
            }
            
            for (float y = -20; y <= 20; y += gridSize)
            {
                Gizmos.DrawLine(new Vector3(-20, y, 0), new Vector3(20, y, 0));
            }
        }
    }
}